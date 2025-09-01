using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using TrainC1.data.DTO;
using TrainC1.Models;

namespace TrainC1.Interfaces
{
    public interface IPassenger
    {
       Task<bool> AddPassengers(int bookingId, List<PassengerAddDto> passengers);
        // Task<bool> AddPassenger(object passengerDto);
        // Task<List<Passenger>> GetPassengersByUsername(string username);

        Task<(Passenger,Booking,Train)> GetPassenger(string pnr);

        Task<List<Passenger>> GetPassengersByBookingId(int bookingId);

        Task<List<Passenger>> GetPassengersByTrainNumber(string trainNumber);
    }
}