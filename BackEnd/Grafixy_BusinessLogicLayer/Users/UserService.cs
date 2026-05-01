using DAL;
using System;
using System.Collections.Generic;
using System.Net.Mail;
using System.Net;
using System.Threading.Tasks;

namespace BLL
{
    public class UserService
    {
        private readonly UserRepository _userRepository;

        public UserService(string connectionString)
        {
            _userRepository = new UserRepository(connectionString);
        }

        public Task<string> LoginAsync(string email, string password)
        {
            return _userRepository.LoginAndGenerateTokenAsync(email, password);
        }

        public Task<List<UserDto>> GetAllUsersAsync(string adminToken)
        {
            return _userRepository.GetAllUsersByAdminTokenAsync(adminToken);
        }

        public Task<UserDto> GetUserByIdAsync(int userId, string adminToken)
        {
            return _userRepository.GetUserByIDAsync(userId, adminToken);
        }

        public Task<(string message, string token)> AddUserAsync(string fullName, string email, string passwordHash, string phone, string profileImage)
        {
            // هنا ممكن تضيف validation أو logic إضافي
            return _userRepository.AddUserAsync(fullName, email, passwordHash, phone, profileImage);
        }

        public Task<string> UpdateUserAsync(string token, string fullName, string email, string password, string phone, string country, string profileImage)
        {
            return _userRepository.UpdateUserAsync(token, fullName, email, password, phone, country, profileImage);
        }

        public Task<string> DeleteUserAsync(string userId, string adminToken)
        {
            return _userRepository.DeleteUserByIDAsync(userId, adminToken);
        }

        public Task<string> ConvertToDesignerAsync(string UserEmail, string adminToken)
        {
            return _userRepository.ConvertClientToDesignerAsync(UserEmail, adminToken);
        }

        public Task<UserModel> GetUserDataByTokenAsync(string token)
        {
            return _userRepository.GetUserDataByTokenAsync(token);
        }

        public async Task<string> ForgotPasswordAsync(string email)
        {
            // توليد كود عشوائي من 6 أرقام
            var verificationCode = new Random().Next(100000, 999999).ToString();

            // إرسال الكود على الإيميل
            try
            {
                var smtpClient = new SmtpClient("smtp.gmail.com")
                {
                    Port = 587,
                    Credentials = new NetworkCredential("hassanyasser2023@gmail.com", "gqil fglk vrxs sgvs"),
                    EnableSsl = true,
                };

                var mailMessage = new MailMessage
                {
                    From = new MailAddress("yourEmail@example.com"),
                    Subject = "Password Reset Code",
                    Body = $"Your password reset code is: {verificationCode}",
                    IsBodyHtml = false,
                };

                mailMessage.To.Add(email);
                await smtpClient.SendMailAsync(mailMessage);
            }
            catch (Exception ex)
            {
                return $"Error sending email: {ex.Message}";
            }

            // بعد ما تتاكد ان الايميل اتبعت، ابعت الكود والايميل للـ DAL
            return await _userRepository.ForgotPasswordAsync(email, verificationCode);
        }

        public Task<string> ChangePasswordAsync(ChangePasswordRequest request)
        {
            return _userRepository.ChangePasswordAsync(request);
        }

        public Task<string> ChangeOldPasswordAsync(string token, string oldPassword, string newPassword)
        {
            return _userRepository.ChangeOldPasswordAsync(token, oldPassword, newPassword);
        }

        public Task<List<DesignerModel>> GetAllDesignersAsync(string adminToken)
        {
            return _userRepository.GetAllDesignersAsync(adminToken);
        }
    }
}
