using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace TrainC1.data
{
    public class UserDto
    {
        // [Required(ErrorMessage = "User Name is required")]
        public string Username { get; set; } = null!;

        // [Required(ErrorMessage = "Password is required")]
        [DataType(DataType.Password)]

        public string Password { get; set; } = null!;

        // [Required(ErrorMessage = "Email is required")] 
        [DataType(DataType.EmailAddress)]
        public string Email { get; set; } = null!;

        // [Required(ErrorMessage = "Full Name is required")]
        public string FullName { get; set; } = null!;

        // [Required(ErrorMessage = "Phone is required")]
        [DataType(DataType.PhoneNumber)]
        public string Phone { get; set; } = null!;
    }
}