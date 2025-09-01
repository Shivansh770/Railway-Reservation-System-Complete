
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using TrainC1.data;
using TrainC1.Models;
using TrainC1.Services;

namespace TrainC1.Controllers
{
    [Route("api/[controller]")]
    public class TrainController : ControllerBase
    {
        TrainServices service;
        public TrainController(TrainServices _services){
            service = _services;
        }
        
       [HttpPost("AddTrain")]
       public async Task<IActionResult> AddTrain([FromBody]TrainDto train){
            try{
                Train result = await service.AddTrain(train);
                if(result!=null){
                    return Ok(result);
                }
                return BadRequest();
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }

        [HttpDelete("RemoveTrain/{trainId}")]
       public async Task<IActionResult> DeleteTrain(int trainId){
        try{
            bool result = await service.DeleteTrain(trainId);
            if(result){
                return Ok();
            }
            return BadRequest("No Train Found with Train Number");
        }
        catch(Exception ex){
            return BadRequest(ex.Message);
        }
       }

       [HttpPut("UpdateTrain/{trainId}")]
       public async Task<IActionResult> UpdateTrain(int trainId,[FromBody]TrainDto train){
            try{
                bool result = await service.UpdateTrain(trainId,train);
                if(result){
                    return Ok();
                }
                return BadRequest("No Train Found With That Id");
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }

        [HttpGet("GetAllTrains")]
       public async Task<IActionResult> GetAllTrains(){
            try{
                var trains = await service.GetTrains();
                return Ok(trains);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }

       [HttpGet("BySourceAndDestination/{source}/{destination}")]
       public async Task<IActionResult> BySourceAndDestination(string source, string destination){
            try{
                var train = await service.GetTrainsBySourceAndDestination(source,destination);
                if(train==null){
                    return BadRequest("No Trains Available In this Stations");
                }
                return Ok(train);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }

       [HttpGet("AvailbleSeats/{TrainNumber}")]
        public async Task<IActionResult> AvailbleSeats(string TrainNumber){
            try{
                var seats = await service.GetAvailableSeatsInTrain(TrainNumber);
                if(seats==0){
                return NotFound("No Seats Are There");
                }
                return Ok(seats);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }

       [HttpGet("GetAvailableSeatsByTrainNumber/{TrainNumber}")]
       public  IActionResult GetTrainByTrainNumber(string TrainNumber){
            try{
                var train = service.GetAvailableSeatsByTrainNumber(TrainNumber);
                if(train==null){
                    return NotFound("Train Not Found");
                }
                return Ok(train);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }

       [HttpGet("GetPriceByTrainNumber/{TrainNumber}/{className}")]
       public IActionResult GetPriceByTrainNumber(string TrainNumber,string className){
            try{
                var price = service.GetPriceByTrainNumber(TrainNumber,className);
                return Ok(price);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }

       [HttpGet("GetTrainByDate/{date}/{source}/{destination}")]
       public async Task<IActionResult> GetTrainByDate(string date, string source, string destination){
            try{
                var train = await service.GetTrainsByDateSourceAdnDestination(date,source,destination);
                if(train==null){
                    return BadRequest("No Trains Available");
                }
                return Ok(train);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }

       [HttpGet("GetStations/{query}")]
       public async Task<IActionResult> GetStations(string query){
            try{
                var stations = await service.GetStationsAsync(query);
                if(stations==null){
                    return BadRequest("No Stations Found");
                }
                return Ok(stations);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }

       [HttpGet("GetAllTrains2")]
       public async Task<IActionResult> GetAllTrains2(){
            try{
                var trains = await service.GetAllTrains2();
                return Ok(trains);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }

       [HttpGet("GetAllTrainsWithTiers/{source}/{destination}")]
       
       public async Task<IActionResult> GetAllTrainsWithTiers(string source, string destination){
            try{
                var trains = await service.GetallTrainsWithTiers(source,destination);
                return Ok(trains);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
       }
    }
}