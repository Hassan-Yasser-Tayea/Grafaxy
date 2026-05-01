// Controllers/RequestController.cs
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System.Collections.Generic;
using BLL;
using DAL;
using Microsoft.AspNetCore.Cors;

namespace WebAPI.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class RequestController : ControllerBase
    {
        private readonly RequestService _requestService;

        public RequestController(RequestService requestService)
        {
            _requestService = requestService;
        }

        [HttpGet("all")]
        public async Task<IActionResult> GetAll([FromHeader] string userToken)
        {
            try
            {
                var requests = await _requestService.GetAllRequestsAsync(userToken);
                return Ok(requests);
            }
            catch (System.Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id, [FromHeader] string userToken)
        {
            try
            {
                var request = await _requestService.GetRequestByIdAsync(userToken, id);
                return Ok(request);
            }
            catch (System.Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }



        [HttpPost]
        public async Task<IActionResult> Add([FromHeader] string userToken, [FromBody] RequestModel model)
        {
            var result = await _requestService.AddRequestAsync(
                userToken,
                model.ClientUploadURL,
                model.Description,
                model.Notes,
                model.RequestType
            );

            return Ok(result);
        }

        [HttpPut]
        public async Task<IActionResult> Update(RequestUpdateRequest updatedRequest)
        {
            var result = await _requestService.UpdateRequestAsync(
               updatedRequest
            );

            return Ok(result);
        }

        [HttpPost("assign")]
        public async Task<IActionResult> AssignDesigner([FromQuery] int requestId, [FromQuery] int designerId, [FromHeader] string adminToken)
        {
            var message = await _requestService.AssignDesignerToRequestAsync(adminToken, requestId, designerId);
            return Ok(new { message });
        }

        [HttpGet("admin/statistics")]
        public async Task<IActionResult> GetAdminStatistics([FromHeader] string token)
        {
            var stats = await _requestService.GetAdminStatisticsAsync(token);
            return Ok(stats);
        }
        [HttpGet("availability")]
        public async Task<IActionResult> GetAvailability([FromHeader] string userToken)
        {
            if (string.IsNullOrWhiteSpace(userToken))
            {
                return BadRequest(new ApiResponse<object>
                {
                    Success = false,
                    Message = "User token is required."
                });
            }

            try
            {
                var result = await _requestService.GetUserRequestAvailabilityAsync(userToken);

                return Ok(new ApiResponse<RequestAvailabilityDTO>
                {
                    Success = true,
                    Message = "Availability retrieved successfully.",
                    Data = result
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ApiResponse<object>
                {
                    Success = false,
                    Message = "An error occurred while processing the request.",
                    Errors = new { exception = ex.Message }
                });
            }
        }
    }
    public class ApiResponse<T>
        {
            public bool Success { get; set; } = true;
            public string Message { get; set; } = "";
            public T Data { get; set; }
            public object Errors { get; set; } = null;
        }

    
}
