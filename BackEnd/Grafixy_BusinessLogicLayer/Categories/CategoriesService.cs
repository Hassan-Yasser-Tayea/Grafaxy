using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using DAL;

namespace BLL
{
    public class CategoryService
    {
        private readonly CategoryRepository _categoryRepository;

        public CategoryService(string connectionString)
        {
            _categoryRepository = new CategoryRepository(connectionString);
        }

        public async Task<List<CategoryModel>> GetAllCategoriesAsync()
        {
            return await _categoryRepository.GetAllCategoriesAsync();
        }

        public async Task<CategoryModel> GetCategoryByIdAsync(int categoryId)
        {
            if (categoryId <= 0)
                throw new ArgumentException("Invalid category ID.");

            return await _categoryRepository.GetCategoryByIDAsync(categoryId);
        }

        public async Task<(int? CategoryID, string Message)> AddCategoryAsync(string name, string description, string adminToken)
        {
            if (string.IsNullOrWhiteSpace(name) || string.IsNullOrWhiteSpace(adminToken))
                return (null, "Name and admin token are required.");

            return await _categoryRepository.AddCategoryAsync(name, description, adminToken);
        }

        public async Task<string> UpdateCategoryAsync(int categoryId, string name, string description, string adminToken)
        {
            if (categoryId <= 0 || string.IsNullOrWhiteSpace(name) || string.IsNullOrWhiteSpace(adminToken))
                return "Invalid input: Category ID, name, and admin token are required.";

            return await _categoryRepository.UpdateCategoryAsync(categoryId, name, description, adminToken);
        }

        public async Task<string> DeleteCategoryAsync(int categoryId, string adminToken)
        {
            if (categoryId <= 0 || string.IsNullOrWhiteSpace(adminToken))
                return "Invalid input: Category ID and admin token are required.";

            return await _categoryRepository.DeleteCategoryAsync(categoryId, adminToken);
        }
    }
}
