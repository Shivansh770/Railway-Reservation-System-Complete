using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace TrainC1.data.DTO
{
    public class PassengerAddDto
    {
        [Required(ErrorMessage = "Passenger Name is required")]
        [StringLength(50, ErrorMessage = "Passenger Name must be less than 50 characters")]
        public string PassengerName { get; set; } = null!;

        [Required(ErrorMessage = "Age is required")]
        [Range(1, 100, ErrorMessage = "Age must be between 1 and 100")]
        public int Age { get; set; }

        [Required(ErrorMessage = "Gender is required")]
        public string Gender { get; set; } = null!;

        [Required(ErrorMessage = "Seat Number is required")]
        public int BookingId { get; set; }

        [Required(ErrorMessage = "Username is required")]
        public string? Username { get; set; }

    }
}