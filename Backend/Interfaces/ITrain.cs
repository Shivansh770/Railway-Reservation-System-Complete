using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using TrainC1.data;
using TrainC1.Models;

namespace TrainC1.Interfaces
{
    public interface ITrain
    {
        Task<Train> AddTrain(TrainDto trainDto);
        Task<bool> DeleteTrain(int TrainID);

        Task<bool> UpdateTrain(int TrainId, TrainDto train);
       Task< IEnumerable<Train>> GetTrains();
        Task<List<Train>> GetTrainsBySourceAndDestination(string SourceStation, string DestinationStation);

        Task<List<Train>> GetallTrainsWithTiers(string sourceStation, string destinationStation);
        Task<List<Train>> GetTrainsByDateSourceAndDestination(string Date, string SourceStation, string DestinationStation);
        Task<int> GetAvailableSeatsInTrain(string Trainnumber);

         Task<List<Train>> GetAllTrainAsync();
        Dictionary<string, Dictionary<string, int>> GetAvailableSeatsByTrainNumber(string trainNumber);

        double GetPriceByTrainNumber(string trainNumber,string className);

        Task<List<string>> GetStationsAsync(string query);

        Task<List<Train>> GetAllTrains2();
    }
}