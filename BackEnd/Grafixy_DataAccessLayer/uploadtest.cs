using System;
using System.Data;
using System.Data.SqlClient;

namespace Grafixy.DAL
{
    public class UserSubscriptionDAL2
    {
        private readonly string _connectionString;

        public UserSubscriptionDAL2(string connectionString)
        {
            _connectionString = connectionString;
        }

        public object AddUserSubscription2(string userToken, int planId, byte[] image)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_UserSubscription_Add", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                // Input parameters
                cmd.Parameters.AddWithValue("@UserToken_Param", userToken);
                cmd.Parameters.AddWithValue("@PlanID", planId);

                SqlParameter imageParam = new SqlParameter("@Image", SqlDbType.VarBinary, -1);
                imageParam.Value = (object)image ?? DBNull.Value;
                cmd.Parameters.Add(imageParam);

                conn.Open();

                try
                {
                    using (SqlDataReader reader = cmd.ExecuteReader())
                    {
                        if (reader.Read())
                        {
                            // Case: Success (returns NewUserSubscriptionID)
                            if (reader.FieldCount == 1 && reader.GetName(0) == "NewUserSubscriptionID")
                            {
                                return Convert.ToInt32(reader["NewUserSubscriptionID"]);
                            }

                            // Case: Not Client
                            if (reader.FieldCount == 1 && reader.GetName(0) == "message")
                            {
                                return reader["message"].ToString();
                            }

                            // Case: Error
                            if (reader.FieldCount > 1 && reader.GetName(0) == "ErrorMessage")
                            {
                                return new
                                {
                                    ErrorMessage = reader["ErrorMessage"].ToString(),
                                    ErrorNumber = reader["ErrorNumber"].ToString(),
                                    ErrorProcedure = reader["ErrorProcedure"].ToString(),
                                    ErrorLine = reader["ErrorLine"].ToString()
                                };
                            }
                        }

                        return "No data returned.";
                    }
                }
                catch (Exception ex)
                {
                    return new { Error = ex.Message };
                }
            }
        }

      

    }
}
