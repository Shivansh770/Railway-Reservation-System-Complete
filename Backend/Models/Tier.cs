using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace TrainC1.Models;

public partial class Tier
{
    public int TierId { get; set; }

    public int? TrainId { get; set; }

    public string ClassName { get; set; } = null!;

    public string? Description { get; set; }

    public int? Fare { get; set; }

    public int TotalSeats { get; set; }

    [JsonIgnore]

    public virtual ICollection<Booking> Bookings { get; set; } = new List<Booking>();

    [JsonIgnore]
    public virtual Train? Train { get; set; }
}
