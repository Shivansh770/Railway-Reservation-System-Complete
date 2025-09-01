using System;
using System.Collections.Generic;
using System.IO.Compression;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using TrainC1.Context;
using TrainC1.data;
using TrainC1.data.Conversions;
using TrainC1.Interfaces;
using TrainC1.Models;
using System.Globalization;


namespace TrainC1.Repository
{
    public class TrainRepo : ITrain
    {
        DBContext db;
        public TrainRepo(DBContext _db)
        {
            db = _db;
        }
        public async Task<Train> AddTrain(TrainDto trainDto)
        {
            try
            {

                var train1 = await db.Trains.FirstOrDefaultAsync(x => x.TrainNumber == trainDto.TrainNumber);
                if (train1 == null)
                {
                    Train train = TrainConversion.DtoToTrain(trainDto);
                    await db.Trains.AddAsync(train);
                    await db.SaveChangesAsync();
                    return train;
                }
                return null;
            }
            catch (Exception)
            {
                return null;
            }
        }
        public async Task<bool> DeleteTrain(int trainID)
        {
            try
            {
                var train = await db.Trains
                    .Include(t => t.Bookings)
                    .Include(t => t.Tiers)
                    .FirstOrDefaultAsync(t => t.TrainId == trainID);

                if (train == null)
                {
                    return false;
                }

                db.Trains.Remove(train);

                await db.SaveChangesAsync();
                return true;
            }
            catch (Exception)
            {
                return false;
            }
        }


        public async Task<bool> UpdateTrain(int trainId, TrainDto trainDto)
        {
            try
            {
                var train = await db.Trains.FindAsync(trainId);
                if (train == null)
                {
                    return false;
                }
                train.TrainName = trainDto.TrainName.IsNullOrEmpty() ? train.TrainName : trainDto.TrainName;
                train.TrainNumber = trainDto.TrainNumber.IsNullOrEmpty() ? train.TrainNumber : trainDto.TrainNumber;
                train.SourceStation = trainDto.SourceStation.IsNullOrEmpty() ? train.TrainName : trainDto.SourceStation;
                train.DestinationStation = trainDto.DestinationStation.IsNullOrEmpty() ? train.TrainName : trainDto.DestinationStation;
                train.DepartureTime = trainDto.DepartureTime;
                train.ArrivalTime = trainDto.ArrivalTime;
                db.SaveChanges();
                return true;
            }
            catch (Exception)
            {
                return false;
            }
        }
        public async Task<IEnumerable<Train>> GetTrains()
        {
            try
            {
                var trains = await db.Trains.ToListAsync();
                return trains;
            }
            catch (Exception)
            {
                return null!;
            }
        }

        public async Task<List<Train>> GetTrainsBySourceAndDestination(string sourceStation, string destinationStation)
        {
            try
            {

                DateTime travelDate = DateTime.Now;
                var trains = await db.Trains
                    .Where(t => t.SourceStation == sourceStation &&
                                t.DestinationStation == destinationStation && t.ArrivalTime > travelDate)
                                .Include(t => t.Tiers)
                    .ToListAsync();

                return trains;
            }
            catch (Exception ex)
            {
                // Handle exception or logging here
                Console.WriteLine($"Error retrieving trains: {ex.Message}");
                return null;
            }
        }

        public async Task<int> GetAvailableSeatsInTrain(string Trainnumber)
        {
            try
            {
                var seats = await GetTrainIdByTrainNumber(Trainnumber);
                var totalAvailableSeats = await db.Tiers
                .Where(t => t.TrainId == seats)
                .SumAsync(t => t.TotalSeats);
                return totalAvailableSeats;
            }
            catch (Exception)
            {
                return 0;
            }

        }
        public async Task<int> GetTrainIdByTrainNumber(string TrainNumber)
        {
            var i = await db.Trains.FirstOrDefaultAsync(x => x.TrainNumber == TrainNumber);
            return i!.TrainId;
        }

        public async Task<List<Train>> GetAllTrainAsync()
        {
            return await db.Trains.ToListAsync();
        }

        public Dictionary<string, Dictionary<string, int>> GetAvailableSeatsByTrainNumber(string trainNumber)
        {
            // Dictionary to store available seats per tier
            var availableSeats = new Dictionary<string, Dictionary<string, int>>();

            // Query to fetch the train based on train number with its associated tiers and bookings
            var train = db.Trains
                .Include(t => t.Tiers)
                .ThenInclude(tier => tier.Bookings)
                .FirstOrDefault(t => t.TrainNumber == trainNumber);

            if (train != null)
            {
                availableSeats[trainNumber] = new Dictionary<string, int>();

                foreach (var tier in train.Tiers)
                {
                    var tierName = tier.ClassName;

                    // Calculate total seats booked for this tier
                    var totalBookedSeats = tier.Bookings.Sum(b => b.NuuberOfSeats);

                    // Calculate available seats: TotalSeats - TotalBookedSeats
                    var available = tier.TotalSeats - totalBookedSeats;

                    // Store available seats count for the current tier
                    availableSeats[trainNumber][tierName] = available;
                }
            }

            return availableSeats;
        }

        public double GetPriceByTrainNumber(string trainNumber, string className)
        {
            var train = db.Trains.FirstOrDefault(x => x.TrainNumber == trainNumber);

            if (train == null)
            {
                throw new InvalidOperationException($"Train with number '{trainNumber}' not found.");
            }

            var tier = db.Tiers.FirstOrDefault(x => x.TrainId == train.TrainId && x.ClassName == className);

            if (tier == null)
            {
                throw new InvalidOperationException($"Tier for train '{trainNumber}' and class '{className}' not found.");
            }

            return Convert.ToDouble(tier.Fare);
        }

        public async Task<List<Train>> GetTrainsByDateSourceAndDestination(string Date, string SourceStation, string DestinationStation)
        {
            try
            {
                DateTime travelDate = DateTime.ParseExact(Date, "yyyy-MM-dd", CultureInfo.InvariantCulture);

                // Define the margin dates
                DateTime startDate = travelDate.AddDays(-1); // One day before
                DateTime endDate = travelDate.AddDays(1);   // One day after

                var trains = await db.Trains
                    .Where(t => t.SourceStation == SourceStation &&
                                t.DestinationStation == DestinationStation &&
                                t.ArrivalTime >= startDate && t.ArrivalTime <= endDate)
                    .Include(t => t.Tiers)
                    .ToListAsync();

                return trains;
            }
            catch (Exception ex)
            {
                // Handle exception or logging here
                Console.WriteLine($"Error retrieving trains: {ex.Message}");
                return null;
            }
        }



        public async Task<List<string>> GetStationsAsync(string query)
        {
            try
            {
                var lowerCaseQuery = query.ToLower();

                var sourceStations = await db.Trains
                    .Where(t => t.SourceStation.ToLower().Contains(lowerCaseQuery))
                    .Select(t => t.SourceStation)
                    .ToListAsync();

                var destinationStations = await db.Trains
                    .Where(t => t.DestinationStation.ToLower().Contains(lowerCaseQuery))
                    .Select(t => t.DestinationStation)
                    .ToListAsync();

                var allStations = sourceStations.Union(destinationStations).Distinct().ToList();

                // Debugging
                Console.WriteLine("Query: " + query);
                Console.WriteLine("Found Stations: " + string.Join(", ", allStations));

                return allStations;
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error: " + ex.Message);
                return new List<string>();
            }
        }

        public async Task<List<Train>> GetAllTrains2()
        {
            try
            {
                return await db.Trains.ToListAsync();
            }
            catch (Exception)
            {
                return null!;
            }
        }

        public Task<List<Train>> GetallTrainsWithTiers(string sourceStation, string destinationStation)
        {
            try
            {
                var trains = db.Trains
                .Where(t => t.SourceStation == sourceStation && t.DestinationStation == destinationStation && t.ArrivalTime > DateTime.Now)
                .Include(t => t.Tiers)
                .ToList();
                return Task.FromResult(trains);
            }
            catch (Exception)
            {
                return null!;
            }
        }




    }
}