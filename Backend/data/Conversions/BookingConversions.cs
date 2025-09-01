// using System;
// using System.Collections.Generic;
// using System.Linq;
// using System.Threading.Tasks;
// using TrainC1.Context;
// using TrainC1.data.DTO;
// using TrainC1.Models;

// namespace TrainC1.data.Conversions
// {
//     public class BookingConversions
//     {
//         DBContext dB = new DBContext();
//         public BookingConversions(DBContext _dB){
//             dB = _dB;
//         }
//         public static Booking ToBooking(CreateBookingDto bookingDto){
//             Booking booking = new Booking{
//                 TrainId = GetTrainId(bookingDto.TrainNumber),
//                 UserId = GetUserId(bookingDto.UserName),
//                 TierId = GetTierId(bookingDto.ClassName, bookingDto.TrainNumber),
//                 BookingDate = DateTime.Now,
//                 TotalFare = ClaculateTotalPrice(bookingDto.ClassName, bookingDto.NumOfSeats),
//                 Status = "Booked"
//             };
//         }
//         public int GetTrainId(string trainNumber){
//             var i = dB.Trains.FirstOrDefault(i=>i.TrainNumber == trainNumber);
//             return i.TrainId;
//         }

//         public int GetUserId(string userName){
//             var i = dB.Users.FirstOrDefault(i=>i.Username == userName);
//             return i.UserId;
//         }

//         public int GetTierId(string className, string trainNumber){
//             var i = dB.Tiers.FirstOrDefault(i=>i.ClassName == className && i.TrainId == GetTrainId(trainNumber));
//             return i.TierId;
//         }
//         public double ClaculateTotalPrice(string className, int TotalSeats){
//             var i = dB.Tiers.FirstOrDefault(i=>i.ClassName == className);
//             return (double) i.Fare * TotalSeats;
//         }
//     }
// }