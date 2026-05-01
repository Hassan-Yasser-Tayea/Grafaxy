using BLL;
using DAL;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Grafixy_Api.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly UserService _userService;

        public UsersController(UserService userService)
        {
            _userService = userService;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            try
            {
                var token = await _userService.LoginAsync(request.Email, request.Password);
                return Ok(new { Token = token });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("all")]
        public async Task<IActionResult> GetAllUsers([FromQuery] string adminToken)
        {
            try
            {
                var users = await _userService.GetAllUsersAsync(adminToken);
                return Ok(users);
            }
            catch (Exception ex)
            {
                return Unauthorized(ex.Message);
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetUserById(int id, [FromQuery] string adminToken)
        {
            try
            {
                var user = await _userService.GetUserByIdAsync(id, adminToken);
                return Ok(user);
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        {
            var result = await _userService.AddUserAsync(request.FullName, request.Email, request.PasswordHash, request.Phone, request.ProfileImage);
            return Ok(new { result.message, result.token });
        }

        [HttpPut("update")]
        public async Task<IActionResult> UpdateUser([FromBody] UpdateUserRequest request)
        {
            var message = await _userService.UpdateUserAsync(request.Token, request.FullName, request.Email, request.Password, request.Phone, request.Country, request.ProfileImage);
            return Ok(new { message });
        }

        [HttpDelete("delete/{userId}")]
        public async Task<IActionResult> DeleteUser(string userId, [FromQuery] string adminToken)
        {
            var message = await _userService.DeleteUserAsync(userId, adminToken);
            return Ok(new { message });
        }

        [HttpPost("convert-to-designer/{UserEmail}")]
        public async Task<IActionResult> ConvertToDesigner(string UserEmail, [FromQuery] string adminToken)
        {
            var message = await _userService.ConvertToDesignerAsync(UserEmail, adminToken);
            return Ok(new { message });
        }

        [HttpGet("me")]
        public async Task<IActionResult> GetUserDataByToken([FromQuery] string token)
        {
            var user = await _userService.GetUserDataByTokenAsync(token);
            return Ok(user);
        }

        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword(string Email)
        {
            var message = await _userService.ForgotPasswordAsync(Email);
            return Ok(new { message });
        }

        [HttpPost("change-password")]
        public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequest request)
        {
            var message = await _userService.ChangePasswordAsync(request);
            return Ok(new { message });
        }

        [HttpPost("change-old-password")]
        public async Task<IActionResult> ChangeOldPassword([FromBody] ChangeOldPasswordRequest request)
        {
            var message = await _userService.ChangeOldPasswordAsync(request.Token, request.OldPassword, request.NewPassword);
            return Ok(new { message });
        }

        [HttpGet("designers")]
        public async Task<IActionResult> GetAllDesigners([FromQuery] string adminToken)
        {
            try
            {
                var designers = await _userService.GetAllDesignersAsync(adminToken);
                return Ok(designers);
            }
            catch (Exception ex)
            {
                return Unauthorized(ex.Message);
            }
        }
    }

    public class LoginRequest
    {
        public string Email { get; set; }
        public string Password { get; set; }
    }

    public class RegisterRequest
    {
        public string FullName { get; set; }
        public string Email { get; set; }
        public string PasswordHash { get; set; }
        public string Phone { get; set; }
        public string ProfileImage { get; set; }
    }

    public class UpdateUserRequest
    {
        public string Token { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string Phone { get; set; }
        public string Country { get; set; }
        public string ProfileImage { get; set; }
    }

    public class ForgotPasswordRequest
    {
        public string Email { get; set; }
        public string Code { get; set; }
    }

    public class ChangeOldPasswordRequest
    {
        public string Token { get; set; }
        public string OldPassword { get; set; }
        public string NewPassword { get; set; }
    }
}
