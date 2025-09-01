using System;
using System.Collections.Generic;

namespace TrainC1.Models;

public partial class Train
{
    public int TrainId { get; set; }

    public string TrainNumber { get; set; } = null!;

    public string TrainName { get; set; } = null!;

    public string SourceStation { get; set; } = null!;

    public string DestinationStation { get; set; } = null!;

    public DateTime DepartureTime { get; set; }

    public DateTime ArrivalTime { get; set; }

    public virtual ICollection<Booking> Bookings { get; set; } = new List<Booking>();

    public virtual ICollection<Tier> Tiers { get; set; } = new List<Tier>();
}
