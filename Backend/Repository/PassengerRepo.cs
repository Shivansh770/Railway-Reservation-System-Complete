using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MailKit.Security;
using Microsoft.EntityFrameworkCore;
using MimeKit;
using TrainC1.Context;
using TrainC1.data.DTO;
using TrainC1.Interfaces;
using TrainC1.Models;

namespace TrainC1.Repository
{
    public class PassengerRepo : IPassenger
    {
        private readonly DBContext _db;

        public PassengerRepo(DBContext db)
        {
            _db = db;
        }

        public async Task<bool> AddPassengers(int bookingId, List<PassengerAddDto> passengers)
        {
            try
            {
                var booking = await _db.Bookings
                    .Include(b => b.Tier) // Include Tier to fetch tier details
                    .FirstOrDefaultAsync(b => b.BookingId == bookingId);

                if (booking == null)
                {
                    throw new ArgumentException($"Booking with ID {bookingId} not found.");
                }

                // Ensure that the number of passengers being added does not exceed the number of seats booked
                int totalPassengers = passengers.Count;
                int currentPassengerCount = await _db.Passengers
                    .Where(p => p.BookingId == bookingId)
                    .CountAsync();

                if (currentPassengerCount + totalPassengers > booking.NuuberOfSeats)
                {
                    throw new ArgumentException($"Cannot add more than {booking.NuuberOfSeats - currentPassengerCount} passengers for Booking ID {bookingId}.");
                }

                // Generate seat numbers for the current booking and tier
                var seatNumbers = await GenerateSeatNumbersAsync(bookingId, booking.TierId, totalPassengers);

                // Add passengers with generated seat numbers to the database
                for (int i = 0; i < totalPassengers; i++)
                {
                    var passengerDto = passengers[i];
                    string seatNumber = seatNumbers[i];

                    Passenger passenger = new Passenger
                    {
                        BookingId = bookingId,
                        PassengerName = passengerDto.PassengerName,
                        Age = passengerDto.Age,
                        Gender = passengerDto.Gender,
                        SeatNumber = seatNumber,
                        Username = passengerDto.Username,
                        PNR = bookingId.ToString().Substring(0, 1) + seatNumber.Substring(0, 2) + passengerDto.PassengerName.Substring(0, 2).ToUpper() + bookingId
                    };
                    User user = await _db.Users.FirstOrDefaultAsync(u => u.Username == passengerDto.Username);
                    var email = new MimeMessage();
                    email.From.Add(MailboxAddress.Parse("anumulasatya7825@gmail.com"));
                    email.To.Add(MailboxAddress.Parse(user.Email)); // Send email to personal email address
                    email.Subject = "Your Booking has been confirmed";
                    email.Body = new TextPart(MimeKit.Text.TextFormat.Html)
                    {
                        Text = @$"Dear {user.Username},<br/>

                            I hope this message finds you well. I am writing to confirm that the booking for my train journey has been successfully completed. Below are the details of the booking<br/>:

                            <b>PNR<b/>: {passenger.PNR}<br/>
                            <b>Passenger Name<b/>: {passenger.PassengerName}<br/>
                            Class/Seat: {passenger.SeatNumber}<br/>
                            I would appreciate it if you could confirm receipt of this email and provide any further instructions if necessary.<br/>

                            Thank you for your assistance. I look forward to the journey.<br/>

                            Best regards,<br/>

                            RailReserve"
                    };
                    using var smtp = new MailKit.Net.Smtp.SmtpClient();
                    smtp.Connect("smtp.gmail.com", 587, SecureSocketOptions.StartTls);
                    smtp.Authenticate("anumulasatya7825@gmail.com", "kaxf cuuu muya pgam");
                    smtp.Send(email);
                    smtp.Disconnect(true);


                    _db.Passengers.Add(passenger);

                    // Save changes to the database
                    await _db.SaveChangesAsync();

                   
                }
                 return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error adding passengers: {ex.Message}");
                return false;
            }
        }

        private async Task<List<string>> GenerateSeatNumbersAsync(int bookingId, int tierId, int totalPassengers)
        {
            var seatNumbers = new List<string>();

            try
            {
                // Fetch the Tier entity based on tierId
                var tier = await _db.Tiers
                    .FirstOrDefaultAsync(t => t.TierId == tierId);

                if (tier == null)
                {
                    throw new ArgumentException($"Tier with ID {tierId} not found.");
                }

                // Fetch existing seat numbers for the current tier
                var existingSeatNumbers = await _db.Passengers
                    .Where(p => p.Booking.TierId == tierId && p.SeatNumber != null)
                    .Select(p => p.SeatNumber)
                    .ToListAsync();

                // Determine the next available seat number globally for the current tier
                int nextSeatNumber = 1;

                // If there are existing seat numbers, find the maximum seat number and increment from there
                if (existingSeatNumbers.Any())
                {
                    var maxSeatNumber = existingSeatNumbers
                        .Where(sn => sn!.StartsWith(GetSeatNumberPrefix(tier.ClassName))) // Filter to the current tier's seat numbers
                        .Select(sn => int.TryParse(sn!.Substring(GetSeatNumberPrefix(tier.ClassName).Length), out int num) ? num : 0)
                        .DefaultIfEmpty(0) // Handle case where no seat numbers exist
                        .Max();

                    nextSeatNumber = maxSeatNumber + 1;
                }

                // Generate seat numbers ensuring uniqueness within the current booking and tier
                for (int i = 0; i < totalPassengers; i++)
                {
                    string seatNumber;
                    do
                    {
                        seatNumber = $"{GetSeatNumberPrefix(tier.ClassName)}{nextSeatNumber}";
                        nextSeatNumber++;
                    } while (existingSeatNumbers.Contains(seatNumber));

                    seatNumbers.Add(seatNumber);
                    existingSeatNumbers.Add(seatNumber); // Track used seat numbers within the current booking and tier
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error generating seat numbers: {ex.Message}");
                throw; // Rethrow the exception to propagate it upwards
            }

            return seatNumbers;
        }


        private string GetSeatNumberPrefix(string className)
        {
            // Define custom seat number prefixes based on class name
            switch (className.ToUpper())
            {
                case "SLEEPER":
                    return "S";
                default:
                    return className.Substring(0, 1).ToUpper(); // Default to first letter of class name
            }
        }

        public async Task<(Passenger, Booking, Train)> GetPassenger(string pnr)
        {
            try
            {
                var passenger = await _db.Passengers
                .FirstOrDefaultAsync(p => p.PNR == pnr);
                var booking = await _db.Bookings.FirstOrDefaultAsync(x => x.BookingId == passenger.BookingId);
                var train = await _db.Trains.FirstOrDefaultAsync(x => x.TrainId == booking.TrainId);
                if (passenger == null)
                {
                    return (null!, null, null)!;
                }
                return (passenger, booking, train)!;
            }
            catch (Exception ex)
            {
                return (null!, null!, null!);
            }
        }

        public async Task<List<Passenger>> GetPassengersByBookingId(int bookingId)
        {
            try
            {
                var passengers = await _db.Passengers
                    .Where(x => x.Booking.BookingId == bookingId)
                    .ToListAsync();
                return passengers;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error getting passengers: {ex.Message}");
                return new List<Passenger>();
            }
        }

        public async Task<List<Passenger>> GetPassengersByTrainNumber(string trainNumber)
        {
            try
            {
                var passengers = await _db.Passengers
                    .Where(x => x.Booking.Train.TrainNumber == trainNumber)
                    .ToListAsync();
                return passengers;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error getting passengers: {ex.Message}");
                return new List<Passenger>();
            }
        }
    }
}
