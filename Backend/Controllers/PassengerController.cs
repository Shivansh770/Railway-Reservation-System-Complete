using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using TrainC1.data.DTO;
using TrainC1.Models;
using TrainC1.Services;

namespace TrainC1.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PassengerController : ControllerBase
    {
        PassengersServices service;
        public PassengerController(PassengersServices _service)
        {
            service = _service;
        }
        [HttpPost("AddPassenger/{bookingId}")]
        public async Task<IActionResult> AddPassengers(int bookingId,[FromBody] List<PassengerAddDto> passengers)
        {
            try
            {
                bool result = await service.AddPassengers(bookingId, passengers);
                if (result == true)
                {
                    return Ok("Passenger Added Successfully");
                }
                return BadRequest();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("GetPassenger/{pnr}")]
        public async Task<IActionResult> GetPassenger(string pnr){
            try{
                var (passenger,booking,train) = await service.GetPassenger(pnr);
                return Ok(new { Passengere = passenger, Booking = booking , Train = train});
            }
            catch(Exception){
                return BadRequest();
            }
        }

        // [HttpGet("GetPassengersByUsername/{username}")]
        // public async Task<List<Passenger>> GetPassengersByUsername(string username){
        //     try{
        //         var passengers = await service.GetPassengersByUsername(username);
        //         return passengers;
        //     }
        //     catch(Exception){
        //         return null!;
        //     }
        // }

        [HttpGet("GetPassengersByBookingId/{bookingId}")]
        public async Task<IActionResult> GetPassengersByBookingId(int bookingId){   
            try{
                var passengers = await service.GetPassengersByBookingId(bookingId);
                return Ok(passengers);
            }
            catch(Exception){
                return BadRequest();
            }
        }

        [HttpGet("GetPassengersByTrainNumber/{trainNumber}")]
        public async Task<IActionResult> GetPassengersByTrainNumber(string trainNumber){
            try{
                var passengers = await service.GetPassengersByTrainNumber(trainNumber);
                return Ok(passengers);
            }
            catch(Exception){
                return BadRequest();
            }
        }
    }
}