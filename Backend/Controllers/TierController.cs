using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using TrainC1.data;
using TrainC1.data.DTO;
using TrainC1.Services;

namespace TrainC1.Controllers
{
    [Route("[controller]")]
    public class TierController : Controller
    {
        TierServices services;
        public TierController(TierServices _services){
            services=_services;
        }
        [HttpPost("AddTiers/{trainId}")]
        public async Task<IActionResult> AddTiers(int trainId,[FromBody]TierDto tier){
            bool i =await services.AddTiers(trainId,tier);
            if(i){
                return Ok("Added successfully");
            }
            return BadRequest("Something went wrong");
        }

        [HttpPut("UpdateTier/{tierId}")]
        public async Task<IActionResult> UpdateTier(int tierId,[FromBody]TireUpdateDto tierDto){
            try{
                bool i =await services.UpdateTier(tierId,tierDto);
                if(i){
                    return Ok("Updated successfully");
                }
                return BadRequest("Something went wrong");
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("Delete a Tier")]
        public async Task<IActionResult> DeleteTier(string className, string TrainNumber){
            try{
                bool result =await services.DeleteTier(className,TrainNumber);
                if(result){
                    return Ok("Deleted successfully");
                }
                return BadRequest("Something went wrong");
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("GetTiersByTrainId/{trainId}")]
        public async Task<IActionResult> GetTiersByTrainId(int trainId){
            try{
                var result =await services.GetTiersByTrainId(trainId);
                if(result!=null){
                    return Ok(result);
                }
                return BadRequest("Something went wrong");
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
        }
        
    }
}