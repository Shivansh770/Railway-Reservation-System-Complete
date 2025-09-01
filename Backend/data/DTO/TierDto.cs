using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace TrainC1.data
{
    public class TierDto
    {


        [Required(ErrorMessage = "Class Name is required")]

        public string ClassName { get; set; } = null!;

        public string? Description { get; set; }

        [Required(ErrorMessage = "Fare is required")]

        [Range(1, 10000, ErrorMessage = "Fare must be between 1 and 1000")]

        public int? Fare { get; set; }

        [Required(ErrorMessage = "Total Seats are required")]

        // [Range(1, 500, ErrorMessage = "Total Seats must be between 1 and 100")]

        public int TotalSeats { get; set; }
    }
}