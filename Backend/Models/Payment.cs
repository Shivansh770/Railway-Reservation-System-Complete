using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace TrainC1.Models
{
    public class Payment
    {
        public int PaymentId { get; set; }

        public string? PaymentType { get; set; }

        public int Amount { get; set; }

        public DateTime PaymentDate { get; set; }
        public int BookingId { get; set; }

        public virtual Booking Booking { get; set; } = null!;
    }
}