using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using TrainC1.data;
using TrainC1.data.DTO;
using TrainC1.Models;

namespace TrainC1.Interfaces
{
    public interface IUser
    {
        Task<bool> AddUser(UserDtoIntial user);

        Task<bool>  DeleteUser(string  user_Name, string password);

        Task<bool>  UpdateUser(string userName, UserDto user);

        Task<User>  UserLogin(string name, string password);
        Task<List<User>> GetUsers();
         Task<User> GetUserByUsername(string username);

         Task<bool> UpdatePassword( string user_Name,string password, string newPassword);
         Task<bool> ForgotPassword(string user_Name);
    }
}