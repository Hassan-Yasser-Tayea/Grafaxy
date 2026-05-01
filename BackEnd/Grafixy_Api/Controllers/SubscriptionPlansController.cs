// Controllers/SubscriptionPlansController.cs
using Microsoft.AspNetCore.Mvc;
using System;
using System.Threading.Tasks;
using System.Collections.Generic;
using BLL;
using DAL;
using Microsoft.AspNetCore.Cors;

namespace WebAPI.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class SubscriptionPlansController : ControllerBase
    {
        private readonly SubscriptionPlanService _service;

        public SubscriptionPlansController(SubscriptionPlanService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<List<SubscriptionPlanDto>>> GetAll()
        {
            var plans = await _service.GetAllPlansAsync();
            return Ok(plans);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<SubscriptionPlanDto>> GetById(int id)
        {
            try
            {
                var plan = await _service.GetPlanByIdAsync(id);
                return Ok(plan);
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> Add([FromHeader] string adminToken, [FromBody] SubscriptionPlanDto model)
        {
            try
            {
                var result = await _service.AddPlanAsync(
                    adminToken,
                    model.PlanName,
                    model.Price,
                    model.MaxDesigns,
                    model.DeliveryTimeRange,
                    model.MaxRevisions,
                    model.UnlimitedDesigns,
                    model.UnlimitedRevisions
                );

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromHeader] string adminToken, [FromBody] SubscriptionPlanDto model)
        {
            try
            {
                var result = await _service.UpdatePlanAsync(
                    adminToken,
                    id,
                    model.PlanName,
                    model.Price,
                    model.MaxDesigns,
                    model.DeliveryTimeRange,
                    model.MaxRevisions,
                    model.UnlimitedDesigns,
                    model.UnlimitedRevisions
                );

                return Ok(new { message = result });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id, [FromHeader] string adminToken)
        {
            try
            {
                var result = await _service.DeletePlanAsync(adminToken, id);
                return Ok(new { message = result });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }
    }
}
