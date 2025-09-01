using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using TrainC1.Models;

namespace TrainC1.Context;

public partial class DBContext : DbContext
{
    public DBContext()
    {
    }

    public DBContext(DbContextOptions<DBContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Booking> Bookings { get; set; }

    public virtual DbSet<Passenger> Passengers { get; set; }

    public virtual DbSet<Tier> Tiers { get; set; }

    public virtual DbSet<Train> Trains { get; set; }

    public virtual DbSet<User> Users { get; set; }
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Booking>(entity =>
        {
            entity.HasKey(e => e.BookingId).HasName("PK__Bookings__73951ACD200D1A01");

            entity.Property(e => e.BookingId).HasColumnName("BookingID");
            entity.Property(e => e.BookingDate).HasColumnType("datetime");
            entity.Property(e => e.DepartureDate).HasColumnType("datetime");
            entity.Property(e => e.Status)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.TierId).HasColumnName("TierID");
            entity.Property(e => e.TotalFare).HasColumnType("decimal(10, 2)");
            entity.Property(e => e.TrainId).HasColumnName("TrainID");
            entity.Property(e => e.UserId).HasColumnName("UserID");

            entity.HasOne(d => d.Tier).WithMany(p => p.Bookings)
                .HasForeignKey(d => d.TierId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Bookings__TierID__46E78A0C");

            entity.HasOne(d => d.Train).WithMany(p => p.Bookings)
                .HasForeignKey(d => d.TrainId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Bookings__TrainI__45F365D3");

            entity.HasOne(d => d.User).WithMany(p => p.Bookings)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Bookings__UserID__44FF419A");
        });

        modelBuilder.Entity<Passenger>(entity =>
        {
            entity.HasKey(e => e.PassengerId).HasName("PK__Passenge__88915F90B7B88710");

            entity.Property(e => e.PassengerId).HasColumnName("PassengerID");
            entity.Property(e => e.BookingId).HasColumnName("BookingID");
            entity.Property(e => e.Gender)
                .HasMaxLength(10)
                .IsUnicode(false);
            entity.Property(e => e.PassengerName)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.SeatNumber)
                .HasMaxLength(20)
                .IsUnicode(false);

            entity.HasOne(d => d.Booking).WithMany(p => p.Passengers)
                .HasForeignKey(d => d.BookingId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Passenger__Booki__49C3F6B7");
        });

        modelBuilder.Entity<Tier>(entity =>
        {
            entity.HasKey(e => e.TierId).HasName("PK__Tier__362F55FD7850AA45");

            entity.ToTable("Tier");

            entity.HasIndex(e => e.ClassName);

            entity.Property(e => e.TierId).HasColumnName("TierID");
            entity.Property(e => e.ClassName)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.Description)
                .HasMaxLength(255)
                .IsUnicode(false);
            entity.Property(e => e.Fare).HasColumnName("fare");
            entity.Property(e => e.TrainId).HasColumnName("TrainID");

            entity.HasOne(d => d.Train).WithMany(p => p.Tiers)
                .HasForeignKey(d => d.TrainId)
                .HasConstraintName("FK__Tier__TrainID__412EB0B6");
        });

        modelBuilder.Entity<Train>(entity =>
        {
            entity.HasKey(e => e.TrainId).HasName("PK__Trains__8ED2725ADF26162E");

            entity.HasIndex(e => e.TrainNumber, "UQ__Trains__10C2CD2FCD0F5956").IsUnique();

            entity.Property(e => e.TrainId).HasColumnName("TrainID");
            entity.Property(e => e.ArrivalTime).HasColumnType("datetime");
            entity.Property(e => e.DepartureTime).HasColumnType("datetime");
            entity.Property(e => e.DestinationStation)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.SourceStation)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.TrainName)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.TrainNumber)
                .HasMaxLength(20)
                .IsUnicode(false);
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.UserId).HasName("PK__Users__1788CCAC79D203F4");

            entity.HasIndex(e => e.Username, "UQ__Users__536C85E47C3DC264").IsUnique();

            entity.Property(e => e.UserId).HasColumnName("UserID");
            entity.Property(e => e.Email)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.FullName)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.Password)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.Phone)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.Username)
                .HasMaxLength(50)
                .IsUnicode(false);
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
