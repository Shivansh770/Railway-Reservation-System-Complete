using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace TrainC1.Models;

public partial class Passenger
{
    public int PassengerId { get; set; }

    public string? Username{get;set;}

    public int BookingId { get; set; }

    public string PassengerName { get; set; } = null!;

    public int Age { get; set; }

    public string Gender { get; set; } = null!;

    public string PNR { get; set; }


    public string? SeatNumber { get; set; }

    [JsonIgnore]

    public virtual Booking Booking { get; set; } = null!;
}
