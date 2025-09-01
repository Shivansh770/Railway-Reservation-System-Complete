using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace TrainC1.data.DTO
{
    public class TireUpdateDto
    {
         [Required(ErrorMessage = "Train Number is required")]
        public string? TrainNumber { get; set; }

        [Required(ErrorMessage = "Class Name is required")]

        public string ClassName { get; set; } = null!;

        public string? Description { get; set; }

        public int? Fare { get; set; }

        public int TotalSeats { get; set; }
    }
}