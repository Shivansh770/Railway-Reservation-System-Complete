using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;
using MailKit.Security;
using MimeKit;
using TrainC1.data.DTO;
using TrainC1.Models;

namespace TrainC1.data.Conversions
{
    public class UserConvertions
    {
        public static User DtoToUser(UserDtoIntial userDto){
            User user = new User{
                Username = userDto.Username,
                Email = userDto.Email,
                Phone = userDto.Phone,
                FullName = userDto.FullName,
                Role = "User",
                Password = GetPassword(userDto.Username,userDto.Phone,userDto.Email)
                
            };
            bool i = SendEmail(user);
            if(i){
                Console.WriteLine("\n\n\n\n\nEmail sent successfully");
            }
            else{
                Console.WriteLine("\n\n\n\n\nEmail not sent");
            }
            return user;
        }

        public static string GetPassword(string userName,string Phone,string Email){
            string password = userName.Substring(0,1).ToUpper()+userName.Substring(1,3).ToLower()+'@'+Phone.Substring(6);


        string fromEmail = "chanty639c@gmail.com";
        // Sender's password
        string passwordEmail = "Chanty986253@";

        // Receiver's email address
        string toEmail = Email;
        
        // Mail subject
        string subject = "Password for railway reservation";

        // Mail body
        string body = "This is your Password :-"+password;

        // SMTP server address
        string smtpAddress = "smtp.example.com";
        // SMTP port number
        int portNumber = 587;

        try
        {
            // Create SMTP client
            SmtpClient smtpClient = new SmtpClient(smtpAddress, portNumber);
            smtpClient.EnableSsl = true; // Enable SSL/TLS
            smtpClient.UseDefaultCredentials = false;
            smtpClient.Credentials = new NetworkCredential(fromEmail, passwordEmail);

            // Create MailMessage object
            MailMessage mail = new MailMessage();
            mail.From = new MailAddress(fromEmail);
            mail.To.Add(toEmail);
            mail.Subject = subject;
            mail.Body = body;

            // Send the email
            smtpClient.Send(mail);

            Console.WriteLine("Email sent successfully!");
        }
        catch (Exception)
        {
        }

            return password;
        }
        public static bool SendEmail(User user){

            try{
                     var email = new MimeMessage();
                        email.From.Add(MailboxAddress.Parse("anumulasatya7825@gmail.com"));
                        email.To.Add(MailboxAddress.Parse(user.Email)); // Send email to personal email address
                        email.Subject = "Your LogIn Credentials";
                        email.Body = new TextPart(MimeKit.Text.TextFormat.Html)
                        {
                            Text = @"you are succesfully loggedin for the railway reservation and These are your UserId and Password <br>" +
                                "UserId: " + user.Username + "<br>" +
                                "Password: " + user.Password
                        };
                        using var smtp = new MailKit.Net.Smtp.SmtpClient();
                        smtp.Connect("smtp.gmail.com", 587, SecureSocketOptions.StartTls);
                        smtp.Authenticate("anumulasatya7825@gmail.com", "kaxf cuuu muya pgam");
                        smtp.Send(email);
                        smtp.Disconnect(true);
                    return true;
            }
            catch(Exception ex){
                Console.WriteLine(ex.Message);
                return false;
            }
            
        }
    }




















// Send emails
                    // var users = await _context.Users.ToListAsync();
                    // foreach (var user in users)
                    // {
                    //     var email = new MimeMessage();
                    //     email.From.Add(MailboxAddress.Parse("sdurga9990@gmail.com"));
                    //     email.To.Add(MailboxAddress.Parse(user.Email)); // Send email to personal email address
                    //     email.Subject = "Your LogIn Credentials";
                    //     email.Body = new TextPart(MimeKit.Text.TextFormat.Html)
                    //     {
                    //         Text = "you are succesfully loggedin and These are your UserId and Password <br>" +
                    //             "UserId: " + user.Email + "<br>" +
                    //             "Password: " + user.Password
                    //     };
                    //     using var smtp = new MailKit.Net.Smtp.SmtpClient();
                    //     smtp.Connect("smtp.gmail.com", 587, SecureSocketOptions.StartTls);
                    //     smtp.Authenticate("sdurga9990@gmail.com", "vyzq vyrb egrp esyv");
                    //     smtp.Send(email);
                    //     smtp.Disconnect(true);
                    // }
}