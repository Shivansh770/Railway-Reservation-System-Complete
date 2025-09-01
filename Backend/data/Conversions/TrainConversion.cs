using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using TrainC1.Models;

namespace TrainC1.data.Conversions
{
    public class TrainConversion
    {
        public static Train DtoToTrain(TrainDto trainDto){
            Train i = new Train{
                
                TrainNumber = trainDto.TrainNumber,
                TrainName = trainDto.TrainName,
                SourceStation = trainDto.SourceStation,
                DestinationStation= trainDto.DestinationStation,
                DepartureTime = trainDto.DepartureTime,
                ArrivalTime = trainDto.ArrivalTime,
                
            };
            return i;
        }
    }
}