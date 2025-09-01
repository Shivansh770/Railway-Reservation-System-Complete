using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TrainC1.Context;
using TrainC1.data.DTO;
using TrainC1.Repository;
using TrainC1.Services;

namespace TrainC1.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookingController : ControllerBase
    {
        BookingServices service;
        public BookingController(BookingServices _booking)
        {
            service = _booking;
        }
        [HttpPost("CreateBooking")]
        public async Task<IActionResult> CreateBooking( CreateBookingDto booking)
        {
            try
            {
                int result = await service.CreateBooking(booking);
                if (result!=0)
                {
                    return Ok(result);
                }
                return BadRequest("Something went wrong");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }

        }

        [HttpGet("GetAllBookingsByUsername/{username}")]
        public async Task<IActionResult> GetAllBookingsByUsername(string username)
        {
            try
            {
                var result = await service.GetAllBookingsByUsername(username);
                if (result!=null)
                {
                    return Ok(result);
                }
                return BadRequest("Something went wrong");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("GetPassengersByBookingId/{bookingId}")]
        public async Task<IActionResult> GetPassengersByBookingId(int bookingId)
        {
            try
            {
                var result = await service.GetPassengersByBookingId(bookingId);
                if (result!=null)
                {
                    return Ok(result);
                }
                return BadRequest("Something went wrong");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("DeleteBooking/{bookingId}")]
        public async Task<IActionResult> DeleteBooking(int bookingId)
        {
            try
            {
                bool result = await service.DeleteBooking(bookingId);
                if (result)
                {
                    return Ok();
                }
                return BadRequest("Something went wrong");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        // [HttpGet("GetAllBookings")]
        // public IActionResult GetAllBookings(){
        //     return Ok(b.GetAllBookings());
        // }

        [HttpGet("BookingsByUser/{username}")]
        public async Task<IActionResult> BookingsByUser(string username)
        {
            try
            {
                var result = await service.BookingsByUser(username);
                if (result!=null)
                {
                    return Ok(result);
                }
                return BadRequest("Something went wrong");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}