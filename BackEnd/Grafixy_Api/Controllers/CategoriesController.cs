// Controllers/CategoryController.cs
using Microsoft.AspNetCore.Mvc;
using BLL;
using DAL;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Cors;

namespace WebAPI.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    public class CategoryController : ControllerBase
    {
        private readonly CategoryService _categoryService;

        public CategoryController(CategoryService categoryService)
        {
            _categoryService = categoryService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _categoryService.GetAllCategoriesAsync();
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var category = await _categoryService.GetCategoryByIdAsync(id);
            if (category == null) return NotFound();
            return Ok(category);
        }

        [HttpPost]
        public async Task<IActionResult> Add([FromBody] CategoryModel model, [FromHeader] string adminToken)
        {
            var (newId, message) = await _categoryService.AddCategoryAsync(model.Name, model.Description, adminToken);
            if (!string.IsNullOrEmpty(message)) return BadRequest(new { message });
            return Ok(new { CategoryID = newId });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] CategoryModel model, [FromHeader] string adminToken)
        {
            var message = await _categoryService.UpdateCategoryAsync(id, model.Name, model.Description, adminToken);
            return Ok(new { message });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id, [FromHeader] string adminToken)
        {
            var message = await _categoryService.DeleteCategoryAsync(id, adminToken);
            return Ok(new { message });
        }
    }
}
