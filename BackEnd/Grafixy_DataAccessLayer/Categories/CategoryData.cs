using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Threading.Tasks;

namespace DAL
{
    // Model
    public class CategoryModel
    {
        public int CategoryID { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
    }

    // Repository
    public class CategoryRepository
    {
        private readonly string _connectionString;

        public CategoryRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public async Task<List<CategoryModel>> GetAllCategoriesAsync()
        {
            var categories = new List<CategoryModel>();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Category_GetAll", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        categories.Add(new CategoryModel
                        {
                            CategoryID = reader["CategoryID"] != DBNull.Value ? Convert.ToInt32(reader["CategoryID"]) : 0,
                            Name = reader["Name"]?.ToString(),
                            Description = reader["Description"]?.ToString()
                        });
                    }
                }
            }

            return categories;
        }

        public async Task<CategoryModel> GetCategoryByIDAsync(int categoryId)
        {
            CategoryModel category = null;

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Category_GetByID", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@CategoryID", categoryId);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        category = new CategoryModel
                        {
                            CategoryID = reader["CategoryID"] != DBNull.Value ? Convert.ToInt32(reader["CategoryID"]) : 0,
                            Name = reader["Name"]?.ToString(),
                            Description = reader["Description"]?.ToString()
                        };
                    }
                }
            }

            return category;
        }

        public async Task<(int? CategoryID, string Message)> AddCategoryAsync(string name, string description, string adminToken)
        {
            int? newCategoryId = null;
            string message = null;

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Category_Add", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@Name", name);
                cmd.Parameters.AddWithValue("@Description", description);
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader.GetName(0) == "message")
                        {
                            message = reader["message"].ToString();
                        }
                        else if (reader.FieldCount == 1 && reader.GetName(0) == "NewCategoryID")
                        {
                            newCategoryId = Convert.ToInt32(reader["NewCategoryID"]);
                        }
                    }
                }
            }

            return (newCategoryId, message);
        }

        public async Task<string> UpdateCategoryAsync(int categoryId, string name, string description, string adminToken)
        {
            string resultMessage = null;

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Category_Update", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@CategoryID", categoryId);
                cmd.Parameters.AddWithValue("@Name", name);
                cmd.Parameters.AddWithValue("@Description", description);
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader.GetName(0) == "IsUpdated")
                        {
                            int isUpdated = Convert.ToInt32(reader["IsUpdated"]);
                            resultMessage = (isUpdated == 1) ? "✅ Category updated successfully." : "⚠️ No changes detected.";
                        }
                        else if (reader.FieldCount == 1 && reader.GetName(0) == "message")
                        {
                            resultMessage = "❌ " + reader["message"].ToString();
                        }
                    }
                }
            }

            return resultMessage;
        }

        public async Task<string> DeleteCategoryAsync(int categoryId, string adminToken)
        {
            string resultMessage = null;

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Category_Delete", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@CategoryID", categoryId);
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader.GetName(0) == "IsDeleted")
                        {
                            int isDeleted = Convert.ToInt32(reader["IsDeleted"]);
                            resultMessage = (isDeleted == 1)
                                ? "✅ Category deleted successfully."
                                : "⚠️ Deletion failed.";
                        }
                        else if (reader.FieldCount == 1 && reader.GetName(0) == "message")
                        {
                            resultMessage = "❌ " + reader["message"].ToString();
                        }
                    }
                }
            }

            return resultMessage;
        }
    }
}
