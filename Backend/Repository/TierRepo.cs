using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using TrainC1.Context;
using TrainC1.data;
using TrainC1.data.DTO;
using TrainC1.Models;

namespace TrainC1.Repository
{
    public class TierRepo : ITiers
    {
        private readonly DBContext db;
        public TierRepo(DBContext _dB){
            db= _dB;
        }
        public int GetTrainId(string trainNumber){
            var train = db.Trains.FirstOrDefault(i=>i.TrainNumber == trainNumber);
            if(train==null){
                return 0;
            }
            return train.TrainId;
        }
        public Tier DtoToTier(int trainId,TierDto tierDto){
            Tier tier = new Tier{
            TrainId =trainId ,
            ClassName = tierDto.ClassName,
            Description = tierDto.Description,
            Fare = tierDto.Fare,
            TotalSeats = tierDto.TotalSeats
            };
            return tier;
        }

        public async Task<bool> AddTier(int trainId,TierDto tierDto){
            try{
                if(tierDto == null){
                return false;
                }
                var i = DtoToTier(trainId,tierDto);
                if(i.TrainId==0 ){
                    return false;
                }
                db.Tiers.Add(DtoToTier(trainId,tierDto));
                await db.SaveChangesAsync();
                return true;
            }
            catch(Exception){
                return false;
            }
        }

        public async Task<bool> UpdateTier(int tierId,TireUpdateDto tierDto){
            try{
                var tier = db.Tiers.FirstOrDefault(i=>i.TierId == tierId);
                if(tier == null){
                    return false;
                }   
                tier.ClassName = tierDto.ClassName.IsNullOrEmpty()?tier.ClassName:tierDto.ClassName;
                tier.Description = tierDto.Description.IsNullOrEmpty()?tier.Description:tierDto.Description;
                tier.Fare = tierDto.Fare==0?tier.Fare:tierDto.Fare;
                tier.TotalSeats = tierDto.TotalSeats==0?tier.TotalSeats:tierDto.TotalSeats;
                await db.SaveChangesAsync();
                return true;
            }
            catch(Exception){
                return false;
            }
            
        }

        public async Task<bool> DeleteTier(string className, string TrainNumber){
            try{
                var tier = db.Tiers.FirstOrDefault(i=>i.ClassName == className && i.TrainId == GetTrainId(TrainNumber));
                if(tier == null){
                    return false;
                }
                db.Tiers.Remove(tier);
                await db.SaveChangesAsync();
                return true;
            }
            catch(Exception){
                return false;
            }
        }









        public int GetAvailableSeats(int tierId)
    {
        try
        {
            var tier = db.Tiers
                .Include(t => t.Bookings)
                .FirstOrDefault(t => t.TierId == tierId);

            if (tier == null)
            {
                throw new ArgumentException($"Tier with ID {tierId} not found.");
            }

            // Calculate available seats as total seats in the tier minus booked seats
            int totalSeats = tier.TotalSeats;
            int bookedSeats = tier.Bookings.Sum(b => b.NuuberOfSeats); // Assuming NuuberOfSeats is the number of seats booked in each booking

            int availableSeats = totalSeats - bookedSeats;
            return availableSeats;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error calculating available seats: {ex.Message}");
            return 0;
        }
    }

    public async Task<List<Tier>> GetTiersByTrainNumber(int trainId)
    {
        return await db.Tiers
            .Include(t => t.Bookings)
            .Where(t => t.TrainId == trainId)
            .ToListAsync();
    }

        

    }
}