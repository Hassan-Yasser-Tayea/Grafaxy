using System;
using System.Collections.Generic;
using System.Data;
using System.Threading.Tasks;
using Microsoft.Data.SqlClient;

namespace DAL
{
    public class SubscriptionPlanDto
    {
        public int PlanID { get; set; }
        public string PlanName { get; set; }
        public decimal Price { get; set; }
        public int MaxDesigns { get; set; }
        public string DeliveryTimeRange { get; set; }
        public int MaxRevisions { get; set; }
        public bool UnlimitedDesigns { get; set; }
        public bool UnlimitedRevisions { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class SubscriptionPlansRepository
    {
        private readonly string _connectionString;

        public SubscriptionPlansRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public async Task<List<SubscriptionPlanDto>> GetAllPlansAsync()
        {
            var plans = new List<SubscriptionPlanDto>();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_SubscribtionPlans_GetAll", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader.GetName(0).ToLower().Contains("errormessage"))
                        {
                            string error = reader["ErrorMessage"]?.ToString();
                            throw new Exception("❌ SQL Error: " + error);
                        }

                        plans.Add(new SubscriptionPlanDto
                        {
                            PlanID = Convert.ToInt32(reader["PlanID"]),
                            PlanName = reader["PlanName"]?.ToString(),
                            Price = Convert.ToDecimal(reader["Price"]),
                            MaxDesigns = Convert.ToInt32(reader["MaxDesigns"]),
                            DeliveryTimeRange = reader["DeliveryTimeRange"]?.ToString(),
                            MaxRevisions = Convert.ToInt32(reader["MaxRevisions"]),
                            UnlimitedDesigns = Convert.ToBoolean(reader["UnlimitedDesigns"]),
                            UnlimitedRevisions = Convert.ToBoolean(reader["UnlimitedRevisions"]),
                            CreatedAt = Convert.ToDateTime(reader["CreatedAt"])
                        });
                    }
                }
            }

            return plans;
        }

        public async Task<SubscriptionPlanDto> GetPlanByIDAsync(int planID)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_SubscribtionPlans_GetByID", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@PlanID", planID);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader.GetName(0).ToLower().Contains("errormessage"))
                        {
                            string error = reader["ErrorMessage"]?.ToString();
                            throw new Exception("❌ " + error);
                        }

                        return new SubscriptionPlanDto
                        {
                            PlanID = Convert.ToInt32(reader["PlanID"]),
                            PlanName = reader["PlanName"]?.ToString(),
                            Price = Convert.ToDecimal(reader["Price"]),
                            MaxDesigns = Convert.ToInt32(reader["MaxDesigns"]),
                            DeliveryTimeRange = reader["DeliveryTimeRange"]?.ToString(),
                            MaxRevisions = Convert.ToInt32(reader["MaxRevisions"]),
                            UnlimitedDesigns = Convert.ToBoolean(reader["UnlimitedDesigns"]),
                            UnlimitedRevisions = Convert.ToBoolean(reader["UnlimitedRevisions"]),
                            CreatedAt = Convert.ToDateTime(reader["CreatedAt"])
                        };
                    }
                    else
                    {
                        throw new Exception("📭 No data returned.");
                    }
                }
            }
        }

        public async Task<object> AddSubscriptionPlanAsync(string adminToken, string planName, decimal price, int maxDesigns, string deliveryTimeRange, int maxRevisions, bool unlimitedDesigns, bool unlimitedRevisions)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_SubscriptionPlans_Add", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@AdminToken", adminToken);
                cmd.Parameters.AddWithValue("@PlanName", planName);
                cmd.Parameters.AddWithValue("@Price", price);
                cmd.Parameters.AddWithValue("@MaxDesigns", maxDesigns);
                cmd.Parameters.AddWithValue("@DeliveryTimeRange", deliveryTimeRange);
                cmd.Parameters.AddWithValue("@MaxRevisions", maxRevisions);
                cmd.Parameters.AddWithValue("@UnlimitedDesigns", unlimitedDesigns);
                cmd.Parameters.AddWithValue("@UnlimitedRevisions", unlimitedRevisions);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        if (reader.GetName(0) == "NewSubscriptionPlanID")
                        {
                            return Convert.ToInt32(reader["NewSubscriptionPlanID"]);
                        }
                        else if (reader.GetName(0) == "ErrorMessage")
                        {
                            return "Error: " + reader["ErrorMessage"].ToString();
                        }
                        else if (reader.GetName(0) == "message")
                        {
                            return reader["message"].ToString();
                        }
                    }
                }

                return "Unexpected result from stored procedure.";
            }
        }

        public async Task<string> UpdateSubscriptionPlanAsync(string adminToken, int planId, string planName, decimal price, int maxDesigns, string deliveryTimeRange, int maxRevisions, bool unlimitedDesigns, bool unlimitedRevisions)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_SubscriptionPlans_Update", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@TokenAdmin", adminToken);
                cmd.Parameters.AddWithValue("@PlanID", planId);
                cmd.Parameters.AddWithValue("@PlanName", planName);
                cmd.Parameters.AddWithValue("@Price", price);
                cmd.Parameters.AddWithValue("@MaxDesigns", maxDesigns);
                cmd.Parameters.AddWithValue("@DeliveryTimeRange", deliveryTimeRange);
                cmd.Parameters.AddWithValue("@MaxRevisions", maxRevisions);
                cmd.Parameters.AddWithValue("@UnlimitedDesigns", unlimitedDesigns);
                cmd.Parameters.AddWithValue("@UnlimitedRevisions", unlimitedRevisions);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        if (reader.GetName(0).ToLower().Contains("message"))
                        {
                            return reader[0].ToString();
                        }
                    }
                }

                return "No response from the stored procedure.";
            }
        }

        public async Task<string> DeleteSubscriptionPlanAsync(string adminToken, int planID)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_SubscriptionPlans_Delete", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@AdminToken", adminToken);
                cmd.Parameters.AddWithValue("@PlanID", planID);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        if (reader.GetName(0).ToLower().Contains("message"))
                        {
                            return reader[0].ToString();
                        }
                    }
                }

                return "No response from the stored procedure.";
            }
        }
    }
}
