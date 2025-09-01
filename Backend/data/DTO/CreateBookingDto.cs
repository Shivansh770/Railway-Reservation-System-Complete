using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace TrainC1.data.DTO
{
    public class CreateBookingDto
    {
        public string UserName { get; set; } = null!;

        public string TrainNumber { get; set; } = null!;

        public string? ClassName { get; set; }

        public int NumOfSeats { get; set; }


    }
}