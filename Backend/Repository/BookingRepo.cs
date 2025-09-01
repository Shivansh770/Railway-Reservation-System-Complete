using System;
using System.Collections.Generic;
using System.Data.SqlTypes;
using System.Linq;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using TrainC1.Context;
using TrainC1.data.DTO;
using TrainC1.Interfaces;
using TrainC1.Models;

namespace TrainC1.Repository
{
    public class BookingRepo : IBooking
    {
        private readonly DBContext dB;
        public ITiers _tierRepo;

        public BookingRepo(DBContext db, ITiers tierRepo)
        {
            dB = db;
            _tierRepo = tierRepo;
        }
        public async Task<int> CreateBooking(CreateBookingDto bookingDto)
        {
            try
            {
                if (bookingDto == null)
                {
                    throw new ArgumentNullException(nameof(bookingDto));
                }

                Booking booking = ToBooking(bookingDto);

                // Check available seats in the tier
                int availableSeats = _tierRepo.GetAvailableSeats(booking.TierId);
                if (availableSeats < bookingDto.NumOfSeats)
                {
                    throw new ArgumentException($"Not enough seats available in Tier.");
                }

                booking.TotalFare = ClaculateTotalPrice(bookingDto.ClassName!, bookingDto.NumOfSeats);
                booking.Status = "Booked";
                booking.NuuberOfSeats = bookingDto.NumOfSeats;

                dB.Bookings.Add(booking);
                await dB.SaveChangesAsync();
                Booking res = dB.Bookings.FirstOrDefaultAsync(x => x.BookingId == booking.BookingId).Result;
                Console.WriteLine($"Booking created successfully: {res.BookingId}");

                return booking.BookingId;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error creating booking: {ex.Message}");
                return 0;
            }
        }

        public async Task<List<Booking>> GetAllBookingsByUsername(string username)
        {
            try
            {
                var bookings = await dB.Bookings
                    .Include(x => x.User)
                    .Include(x => x.Tier)
                    .Include(x => x.Train)
                    .Include(x => x.Passengers)
                    .Where(x => x.User.Username == username)
                    .ToListAsync();

                var options = new JsonSerializerOptions
                {
                    ReferenceHandler = ReferenceHandler.Preserve,
                    MaxDepth = 32  // Adjust as needed
                };

                var json = JsonSerializer.Serialize(bookings, options);

                return bookings;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error getting bookings: {ex.Message}");
                return new List<Booking>();
            }
        }

        public async Task<List<Passenger>> GetPassengersByBookingId(int bookingId)
        {
            try
            {
                var passengers = await dB.Passengers
                    .Include(x => x.Booking)
                    .Where(x => x.Booking.BookingId == bookingId)
                    .ToListAsync();
                return passengers;
            }
            catch (Exception)
            {
                return new List<Passenger>();
            }
        }

        public async Task<bool> DeleteBooking(int bookingId)
        {
            try
            {
                var bookingToDelete = dB.Bookings
                .Include(b => b.Passengers) // Include passengers to ensure they are deleted
                .FirstOrDefault(b => b.BookingId == bookingId);

                if (bookingToDelete != null)
                {
                    dB.Passengers.RemoveRange(bookingToDelete.Passengers); // Delete passengers first
                    dB.Bookings.Remove(bookingToDelete); // Then delete the booking itself
                    dB.SaveChanges();
                    return true;
                }
                // await dB.SaveChangesAsync();
                return false;
            }
            catch (Exception)
            {
                return false;
            }
        }
































        public Booking ToBooking(CreateBookingDto bookingDto)
        {
            Booking booking = new Booking
            {
                TrainId = GetTrainId(bookingDto.TrainNumber),
                UserId = GetUserId(bookingDto.UserName),
                TierId = GetTierId(bookingDto.ClassName!, bookingDto.TrainNumber),
                TotalFare = ClaculateTotalPrice(bookingDto.ClassName!, bookingDto.NumOfSeats),
                Status = "Booked",
                DepartureDate = GetDepartureTime(bookingDto.TrainNumber),
                NuuberOfSeats = bookingDto.NumOfSeats
            };
            booking.BookingDate = DateTime.Now;
            return booking;
        }
        public int GetTrainId(string trainNumber)
        {
            try
            {
                var i = dB.Trains.FirstOrDefault(i => i.TrainNumber == trainNumber);
                return i!.TrainId;
            }
            catch (Exception)
            {
                return 0;
            }
        }
        public DateTime GetDepartureTime(string trainNumber)
        {
            try
            {
                var i = dB.Trains.FirstOrDefault(i => i.TrainNumber == trainNumber);
                return i!.DepartureTime;
            }
            catch (Exception)
            {
                return new DateTime();
            }
        }

        public int GetUserId(string userName)
        {
            try
            {
                var i = dB.Users.FirstOrDefault(i => i.Username == userName);
                return i!.UserId;
            }
            catch (Exception)
            {
                return 0;
            }
        }

        public int GetTierId(string className, string trainNumber)
        {
            try
            {
                var i = dB.Tiers.FirstOrDefault(i => i.ClassName == className && i.TrainId == GetTrainId(trainNumber));
                return i!.TierId;
            }
            catch (Exception)
            {
                return 0;
            }
        }
        public decimal ClaculateTotalPrice(string className, int TotalSeats)
        {
            var i = dB.Tiers.FirstOrDefault(i => i.ClassName == className);
            return (decimal)i!.Fare! * TotalSeats;
        }

        public async Task<List<Booking>> BookingsByUser(string username){
            try{
                var bookings = await dB.Bookings
                    .Include(x => x.User)
                    .Include(x => x.Tier)
                    .Include(x => x.Train)
                    .Include(x => x.Passengers)
                    .Where(x => x.User.Username == username)
                    .ToListAsync();
                return bookings;
            }
            catch(Exception){
                return new List<Booking>();
            }
        }
    }
}
