using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using TrainC1.data;
using TrainC1.data.DTO;
using TrainC1.Models;

namespace TrainC1.Repository
{
    public interface ITiers
    {
        Task<bool> AddTier(int trainId,TierDto tiers);
        Task<bool> UpdateTier(int tierId,TireUpdateDto tierDto);
        Task<bool> DeleteTier(string className, string TrainNumber);
        int GetAvailableSeats(int tierId);

        Task<List<Tier>> GetTiersByTrainNumber(int trainId);
        
    }
}