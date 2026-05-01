using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Hosting;
using System;
using System.IO;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Authorization;

namespace Grafixy_Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UploadFilesController : ControllerBase
    {
        private readonly string uploadDirectory;

        public UploadFilesController(IWebHostEnvironment env)
        {
            uploadDirectory = Path.Combine(env.WebRootPath, "uploads");
        }
        [AllowAnonymous]
        [HttpPost("UploadFile")]
        public async Task<IActionResult> UploadFileAsync(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("❌ No file uploaded.");

            try
            {
                Directory.CreateDirectory(uploadDirectory);

                string fileName = $"{Guid.NewGuid()}{Path.GetExtension(file.FileName)}";
                string filePath = Path.Combine(uploadDirectory, fileName);

                await using var stream = new FileStream(filePath, FileMode.Create, FileAccess.Write, FileShare.None, 4096, useAsync: true);
                await file.CopyToAsync(stream).ConfigureAwait(false);

                // Generate a URL to access the uploaded file
                string fileUrl = $"{Request.Scheme}://{Request.Host}/uploads/{fileName}";

                return Ok(new { fileName, filePath, fileUrl });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"❌ Upload failed: {ex.Message}");
            }
        }
        [AllowAnonymous]
        [HttpGet("GetFile/{fileName}")]
        public async Task<IActionResult> GetFileAsync(string fileName)
        {
            if (string.IsNullOrWhiteSpace(fileName) || fileName.Contains(".."))
                return BadRequest("❌ Invalid file name.");

            var filePath = Path.Combine(uploadDirectory, fileName);

            if (!System.IO.File.Exists(filePath))
                return NotFound("📭 File not found.");

            try
            {
                var mimeType = GetMimeType(filePath);
                var memory = new MemoryStream();

                await using (var stream = new FileStream(filePath, FileMode.Open, FileAccess.Read, FileShare.Read, 4096, useAsync: true))
                {
                    await stream.CopyToAsync(memory).ConfigureAwait(false);
                }

                memory.Position = 0;

                return File(memory, mimeType, fileName);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"❌ Download failed: {ex.Message}");
            }
        }

        private string GetMimeType(string filePath)
        {
            var extension = Path.GetExtension(filePath).ToLowerInvariant();
            return extension switch
            {
                ".jpg" or ".jpeg" => "image/jpeg",
                ".png" => "image/png",
                ".gif" => "image/gif",
                ".pdf" => "application/pdf",
                // باقي الأنواع...
                _ => "application/octet-stream"
            };
        }
    }
}
