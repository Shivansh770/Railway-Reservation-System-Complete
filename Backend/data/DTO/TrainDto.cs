using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace TrainC1.data
{
    public class TrainDto
    {

        // [Required(ErrorMessage = "Train Number is required")]
        public string TrainNumber { get; set; } = null!;

        // [Required(ErrorMessage = "Train Name is required")]
        public string TrainName { get; set; } = null!;

        // [Required(ErrorMessage = "Source Station is required")]
        public string SourceStation { get; set; } = null!;

        // [Required(ErrorMessage = "Destination Station is required")]
        public string DestinationStation { get; set; } = null!;

        // [Required(ErrorMessage = "Departure Time is required")]
        public DateTime DepartureTime { get; set; }

        // [Required(ErrorMessage = "Arrival Time is required")]
        public DateTime ArrivalTime { get; set; }


    }
}