using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;

namespace DAL
{


    public class UserSubscriptionRequest
    {
        public string UserToken { get; set; }
        public int PlanID { get; set; }
        public string ImageURL { get; set; }
    }


    public class UserSubscription
    {
        public int SubscriptionID { get; set; }
        public string ClientName { get; set; }
        public string PlanName { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string Status { get; set; }
        public string ImageURL { get; set; }
        public string Message { get; set; } // for "You Are Not Admin" or error
    }
    public class UserSubscriptionData
        {
            public int SubscriptionID { get; set; }
            public DateTime StartDate { get; set; }
            public DateTime EndDate { get; set; }
            public string Status { get; set; }
            public string PlanName { get; set; }
            public string Message { get; set; } // يظهر فقط في حالة الرسائل مثل "You Are Not Subscribed"
        }

    public class UserSubscriptionDAL
    {
        private readonly string _connectionString;

        public UserSubscriptionDAL(string connectionString)
        {
            _connectionString = connectionString;
        }

        public async Task<List<UserSubscription>> GetAllUserSubscriptionsAsync(string adminToken)
        {
            var subscriptionsDict = new Dictionary<string, UserSubscription>();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_UserSubscriptions_GetAll", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);

                try
                {
                    await conn.OpenAsync();
                    using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                    {
                        while (await reader.ReadAsync())
                        {
                            if (reader.FieldCount == 1 && reader.GetName(0) == "message")
                            {
                                return new List<UserSubscription>
                        {
                            new UserSubscription { Message = reader["message"].ToString() }
                        };
                            }

                            var clientName = reader["ClientName"]?.ToString();
                            var startDate = Convert.ToDateTime(reader["StartDate"]);

                            if (!subscriptionsDict.ContainsKey(clientName) || subscriptionsDict[clientName].StartDate < startDate)
                            {
                                subscriptionsDict[clientName] = new UserSubscription
                                {
                                    SubscriptionID = Convert.ToInt32(reader["SubscriptionID"]),
                                    ClientName = clientName,
                                    PlanName = reader["PlanName"]?.ToString(),
                                    StartDate = startDate,
                                    EndDate = Convert.ToDateTime(reader["EndDate"]),
                                    Status = reader["Status"]?.ToString(),
                                    ImageURL = reader["ImageURL"]?.ToString()
                                };
                            }
                        }
                    }
                }
                catch (Exception ex)
                {
                    return new List<UserSubscription>
            {
                new UserSubscription { Message = $"Error: {ex.Message}" }
            };
                }
            }

            return subscriptionsDict.Values.ToList();
        }
        public bool IsUserSubscribed(string token)
        {
            bool isSubscribed = false;

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_UserSubscriptions_YourSubscribtionStatus", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@Token", token);

                conn.Open();

                using (SqlDataReader reader = cmd.ExecuteReader())
                {
                    if (reader.Read())
                    {
                        isSubscribed = reader["IsSubscribed"] != DBNull.Value && Convert.ToInt32(reader["IsSubscribed"]) == 1;
                    }
                }
            }

            return isSubscribed;
        }
        public async Task<int?> AddUserSubscriptionAsync(string userToken, int planId, string imageUrl)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_UserSubscription_Add", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@UserToken_Param", userToken);
                cmd.Parameters.AddWithValue("@PlanID", planId);
                cmd.Parameters.AddWithValue("@ImageURL", imageUrl);

                await conn.OpenAsync();
                var result = await cmd.ExecuteScalarAsync();

                if (result != null && int.TryParse(result.ToString(), out int newId))
                    return newId;

                return null;
            }
        }

        public async Task<string> UpdateUserSubscriptionAsync(string adminToken, string customerEmail, string status)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_UserSubscription_Update", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);
                cmd.Parameters.AddWithValue("@CustomerEmail", customerEmail);
                cmd.Parameters.AddWithValue("@Status", status);

                try
                {
                    await conn.OpenAsync();
                    using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                    {
                        if (await reader.ReadAsync())
                        {
                            if (reader["SuccessMessage"] != DBNull.Value)
                                return reader["SuccessMessage"].ToString();
                            if (reader["ErrorMessage"] != DBNull.Value)
                                return reader["ErrorMessage"].ToString();
                        }
                    }

                    return "No response from stored procedure.";
                }
                catch (Exception ex)
                {
                    return $"Exception: {ex.Message}";
                }
            }
        }

        public async Task<UserSubscriptionData> GetSubscriptionDataAsync(string userToken)
        {
            var result = new UserSubscriptionData();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_UserSubscriptions_GetData", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@UserToken", userToken);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader["Message"] != DBNull.Value)
                        {
                            result.Message = reader["Message"].ToString();
                        }
                        else if (reader.FieldCount >= 5)
                        {
                            result.SubscriptionID = Convert.ToInt32(reader["SubscriptionID"]);
                            result.StartDate = Convert.ToDateTime(reader["StartDate"]);
                            result.EndDate = Convert.ToDateTime(reader["EndDate"]);
                            result.Status = reader["Status"].ToString();
                            result.PlanName = reader["PlanName"].ToString();
                        }
                    }
                }
            }

            return result;
        }

        public async Task<string> ActivateSubscriptionAsync(int subscriptionId, string adminToken)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_UserSubscriptions_Activate", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);
                cmd.Parameters.AddWithValue("@SubscriptionID", subscriptionId);

                try
                {
                    await conn.OpenAsync();
                    using (var reader = await cmd.ExecuteReaderAsync())
                    {
                        if (await reader.ReadAsync())
                        {
                            return reader["message"].ToString();
                        }
                        return "No message returned.";
                    }
                }
                catch (Exception ex)
                {
                    return $"❌ Error: {ex.Message}";
                }
            }
        }
    }

}
