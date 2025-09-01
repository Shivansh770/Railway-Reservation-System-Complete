using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using TrainC1.data.DTO;
using TrainC1.Models;

namespace TrainC1.Interfaces
{
    public interface IBooking
    {
        Task<int> CreateBooking(CreateBookingDto bookingDto);

        Task <List<Booking>> GetAllBookingsByUsername(string username);

        Task<List<Passenger>> GetPassengersByBookingId(int bookingId);
        Task<bool> DeleteBooking(int bookingId);

        Task<List<Booking>> BookingsByUser(string username);
    }
}