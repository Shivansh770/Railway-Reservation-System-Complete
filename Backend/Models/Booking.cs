using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace TrainC1.Models;

public partial class Booking
{
    public int BookingId { get; set; }

    public int UserId { get; set; }

    public int TrainId { get; set; }

    [DataType(DataType.Date)]
    public DateTime BookingDate { get; set; }

    [DataType(DataType.Date)]
    public DateTime DepartureDate { get; set; }

    public int TierId { get; set; }
    public int NuuberOfSeats { get; set; }

    public decimal TotalFare { get; set; }

    public string Status { get; set; } = null!;
    [JsonIgnore]
    public virtual ICollection<Passenger> Passengers { get; set; } = new List<Passenger>();

    [JsonIgnore]
    public virtual Tier Tier { get; set; } = null!;

    [JsonIgnore]
    public virtual Train Train { get; set; } = null!;

    [JsonIgnore]
    public virtual User User { get; set; } = null!;
}
