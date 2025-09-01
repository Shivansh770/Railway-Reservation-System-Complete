using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using TrainC1.data;
using TrainC1.data.DTO;
using TrainC1.Models;
using TrainC1.Services;

namespace TrainC1.Controllers
{
    [Route("api/[controller]")]
    public class UserController : Controller
    {
        UserServices services;
        public UserController(UserServices _ser){
            services= _ser;
        }

        [HttpPost("AddUser")]
        public async Task<IActionResult> AddUser([FromBody]UserDtoIntial user){
            try{
                var i = await services.AddUser(user);
                if(i){
                    return Ok("Registration done successfull");
                }
                
                return BadRequest("UserName already exists ");
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("UpdateUser/{user_Name}")]
        public async Task<IActionResult> UpdateUser(string user_Name, [FromBody]UserDto user){
            try{
                bool result = await services.UpdateUser(user_Name,user);
                if(result){
                    return Ok("User update successfull");
                }
                else{
                    return BadRequest("User not found");
            }
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }

        }

        [HttpDelete("DeleteUser/{userName}/{password}")]
        public async Task<IActionResult> DeleteUser(string userName, string password){
            try{
                bool result = await services.DeleteUser(userName,password);
                if(result){
                    return Ok("Deletion done successfull");
                }
                return BadRequest("Inavlid user name or password");
            }
            catch(Exception ex){
                return BadRequest(ex.Message);}
        }

        [HttpGet("UserLogin/{userName}/{password}")]
        public async Task<IActionResult> UserLogin(string userName,string password ){
            try{
                User result =await  services.UserLogin(userName,password);
                if(result != null){
                    return Ok(result);
                }
                return BadRequest("UserName or Password Incorrect");
            }
            catch(Exception ex){
                return BadRequest(ex.Message);}
        }

        [HttpGet("GetAllUsers")]
        public async Task<IActionResult> GetAllUsers(){
            try{
                var result = await services.GetUsers();
                return Ok(result);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("GetUserByUsername/{userName}")]
        public async Task<IActionResult> GetUserByUsername(string userName){
            try{
                var result = await services.GetUserByUsername(userName);
                if(result==null){
                    return BadRequest("User not found");
                }
                return Ok(result);
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("UpdatePassword/{user_Name}/{password}/{newPassword}")]
        public async Task<IActionResult> UpdatePassword(string user_Name, string password, string newPassword){
            try{
                bool result = await services.UpdatePassword( user_Name,password, newPassword);
                if(result){
                    return Ok("Password update successfull");
                }
                return BadRequest("Inavlid user name or password");
            }
            catch(Exception ex){
                return BadRequest(ex.Message);  
            }
        }

        [HttpGet("ForgotPassword/{user_Name}")]
        public async Task<IActionResult> ForgotPassword(string user_Name){
            try{
                bool result = await services.ForgotPassword(user_Name);
                if(result){
                    return Ok("Password sent to your email");
                }
                return BadRequest("Inavlid user name");
            }
            catch(Exception ex){
                return BadRequest(ex.Message);
            }
        }
    }
}