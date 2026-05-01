using BLL;
using DAL;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;

namespace Grafixy_Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserSubscriptionController : ControllerBase
    {
        private readonly UserSubscriptionService _service;
        public class TokenRequest
        {
            public string Token { get; set; }
        }
        public UserSubscriptionController(IConfiguration configuration)
        {
            string connectionString = configuration.GetConnectionString("DefaultConnection");
            _service = new UserSubscriptionService(connectionString);
        }

        [HttpGet("All/{adminToken}")]
        public async Task<ActionResult<List<UserSubscription>>> GetAllSubscriptions(string adminToken)
        {
            try
            {
                var result = await _service.GetAllSubscriptionsAsync(adminToken);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("Add")]
        public async Task<ActionResult<int?>> AddSubscription([FromBody] UserSubscriptionRequest request)
        {
            try
            {
                var result = await _service.AddUserSubscriptionAsync(request.UserToken, request.PlanID, request.ImageURL);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("check")]
        public IActionResult CheckSubscription([FromBody] TokenRequest model)
        {
            if (model == null || string.IsNullOrWhiteSpace(model.Token))
                return BadRequest("Token is required.");

            bool isSubscribed = _service.CheckUserSubscription(model.Token);

            return Ok(new { IsSubscribed = isSubscribed });
        }

        [HttpPut("UpdateStatus")]
        public async Task<ActionResult<string>> UpdateStatus([FromQuery] string adminToken, [FromQuery] string customerEmail, [FromQuery] string status)
        {
            try
            {
                var result = await _service.UpdateUserSubscriptionStatusAsync(adminToken, customerEmail, status);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("GetData/{userToken}")]
        public async Task<ActionResult<UserSubscriptionData>> GetSubscriptionData(string userToken)
        {
            try
            {
                var result = await _service.GetSubscriptionDataAsync(userToken);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("Activate")]
        public async Task<ActionResult<string>> Activate([FromQuery] int subscriptionId, [FromQuery] string adminToken)
        {
            try
            {
                var result = await _service.ActivateSubscriptionAsync(subscriptionId, adminToken);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
