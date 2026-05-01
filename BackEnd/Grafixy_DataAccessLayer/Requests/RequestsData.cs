using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Threading.Tasks;

namespace DAL
{
    public class RequestAvailabilityDTO
    {
        public int AvailableDesigns { get; set; }
        public int AvailableRevisions { get; set; }
        public int DeliveryTimeRange { get; set; }
        public bool UnlimitedDesigns { get; set; }
        public bool UnlimitedRevisions { get; set; }
    }

    public class AdminStatisticsResult
    {
        public int ClientsNumber { get; set; }
        public int DesignersNumber { get; set; }
        public int TotalRequests { get; set; }
        public int ComplitedRequests { get; set; }
        public string Message { get; set; }
    }

    public class RequestModel
    {
        public int RequestID { get; set; }
        public string ClientName { get; set; }
        public string ClientPhone { get; set; }
        public string DesignerName { get; set; }
        public string Status { get; set; }
        public string Description { get; set; }
        public string Notes { get; set; }
        public string RequestType { get; set; }
        public string ClientUploadURL { get; set; }
        public string DesignerUploadURL { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime Deadline { get; set; }
    }

    public class RequestAddResult
    {
        public int? RequestID { get; set; }
        public string Message { get; set; }
    }

    public class RequestUpdateRequest
    {
      public  string userToken {  get; set; }
      public  int requestId {  get; set; }
      public  string status {  get; set; }
      public  string uploadUrl {  get; set; }
      public  string description {  get; set; }
      public  string notes {  get; set; }
       
    }

    public class RequestUpdateResult
    {
        public bool IsSuccess { get; set; }
        public string Message { get; set; }
    }

    public class RequestsRepository
    {
        private readonly string _connectionString;

        public RequestsRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        private bool ColumnExists(SqlDataReader reader, string columnName)
        {
            for (int i = 0; i < reader.FieldCount; i++)
            {
                if (reader.GetName(i).Equals(columnName, StringComparison.OrdinalIgnoreCase))
                    return true;
            }
            return false;
        }

        public async Task<List<RequestModel>> GetAllRequestsAsync(string userToken)
        {
            var requests = new List<RequestModel>();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Requests_GetAll", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@UserToken_Param", userToken);

                await conn.OpenAsync();
                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader.GetName(0).Equals("message", StringComparison.OrdinalIgnoreCase))
                        {
                            string errorMsg = reader["message"].ToString();
                            throw new Exception(errorMsg);
                        }

                        var request = new RequestModel
                        {
                            RequestID = ColumnExists(reader, "RequestID") ? Convert.ToInt32(reader["RequestID"]) : 0,
                            ClientName = ColumnExists(reader, "ClientName") ? reader["ClientName"]?.ToString() : null,
                            ClientPhone = ColumnExists(reader, "ClientPhone") ? reader["ClientPhone"]?.ToString() : null,
                            DesignerName = ColumnExists(reader, "DesignerName") ? reader["DesignerName"]?.ToString() : null,
                            Status = ColumnExists(reader, "Status") ? reader["Status"]?.ToString() : null,
                            Description = ColumnExists(reader, "Description") ? reader["Description"]?.ToString() : null,
                            Notes = ColumnExists(reader, "Notes") ? reader["Notes"]?.ToString() : null,
                            RequestType = ColumnExists(reader, "RequestType") ? reader["RequestType"]?.ToString() : null,
                            ClientUploadURL = ColumnExists(reader, "ClientUploadURL") ? reader["ClientUploadURL"]?.ToString() : null,
                            DesignerUploadURL = ColumnExists(reader, "DesignerUploadURL") ? reader["DesignerUploadURL"]?.ToString() : null,
                            CreatedAt = ColumnExists(reader, "CreatedAt") && reader["CreatedAt"] != DBNull.Value ? Convert.ToDateTime(reader["CreatedAt"]) : DateTime.MinValue,
                            Deadline = ColumnExists(reader, "Deadline") && reader["Deadline"] != DBNull.Value ? Convert.ToDateTime(reader["Deadline"]) : DateTime.MinValue
                        };

                        requests.Add(request);
                    }
                }
            }

            return requests;
        }

        public async Task<RequestAvailabilityDTO> GetRequestAvailabilityAsync(string userToken)
        {
            return await Task.Run(async () =>
            {
                var result = new RequestAvailabilityDTO();

                using (SqlConnection conn = new SqlConnection(_connectionString))
                using (SqlCommand cmd = new SqlCommand("SP_Requests_YouHave", conn))
                {
                    cmd.CommandType = CommandType.StoredProcedure;

                    // Input
                    cmd.Parameters.AddWithValue("@UserToken_Pa", userToken);

                    // Output
                    var availableDesigns = new SqlParameter("@AvailableDesigns", SqlDbType.Int)
                    {
                        Direction = ParameterDirection.Output
                    };
                    var availableRevisions = new SqlParameter("@AvailableRevisions", SqlDbType.Int)
                    {
                        Direction = ParameterDirection.Output
                    };
                    var deliveryRange = new SqlParameter("@DevliveryTimeRange", SqlDbType.Int)
                    {
                        Direction = ParameterDirection.Output
                    };
                    var unlimitedDesigns = new SqlParameter("@UnlimitedDesigns", SqlDbType.Bit)
                    {
                        Direction = ParameterDirection.Output
                    };
                    var unlimitedRevisions = new SqlParameter("@UnlimitedRevisons", SqlDbType.Bit)
                    {
                        Direction = ParameterDirection.Output
                    };

                    cmd.Parameters.Add(availableDesigns);
                    cmd.Parameters.Add(availableRevisions);
                    cmd.Parameters.Add(deliveryRange);
                    cmd.Parameters.Add(unlimitedDesigns);
                    cmd.Parameters.Add(unlimitedRevisions);

                    await conn.OpenAsync();
                    await cmd.ExecuteNonQueryAsync();

                    // Assign results
                    result.AvailableDesigns = availableDesigns.Value != DBNull.Value ? (int)availableDesigns.Value : 0;
                    result.AvailableRevisions = availableRevisions.Value != DBNull.Value ? (int)availableRevisions.Value : 0;
                    result.DeliveryTimeRange = deliveryRange.Value != DBNull.Value ? (int)deliveryRange.Value : 0;
                    result.UnlimitedDesigns = unlimitedDesigns.Value != DBNull.Value && (bool)unlimitedDesigns.Value;
                    result.UnlimitedRevisions = unlimitedRevisions.Value != DBNull.Value && (bool)unlimitedRevisions.Value;
                }

                return result;
            });
        }

        public async Task<RequestModel> GetRequestByIDAsync(string userToken, int requestID)
        {
            RequestModel request = null;

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Requests_GetByID", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@UserToken_Param", userToken);
                cmd.Parameters.AddWithValue("@RequestID", requestID);

                await conn.OpenAsync();
                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader.GetName(0).Equals("message", StringComparison.OrdinalIgnoreCase))
                        {
                            string errorMsg = reader["message"].ToString();
                            throw new Exception(errorMsg);
                        }

                        request = new RequestModel
                        {
                            RequestID = ColumnExists(reader, "RequestID") ? Convert.ToInt32(reader["RequestID"]) : 0,
                            ClientName = ColumnExists(reader, "ClientName") ? reader["ClientName"]?.ToString() : null,
                            ClientPhone = ColumnExists(reader, "ClientPhone") ? reader["ClientPhone"]?.ToString() : null,
                            DesignerName = ColumnExists(reader, "DesignerName") ? reader["DesignerName"]?.ToString() : null,
                            Status = ColumnExists(reader, "Status") ? reader["Status"]?.ToString() : null,
                            Description = ColumnExists(reader, "Description") ? reader["Description"]?.ToString() : null,
                            Notes = ColumnExists(reader, "Notes") ? reader["Notes"]?.ToString() : null,
                            RequestType = ColumnExists(reader, "RequestType") ? reader["RequestType"]?.ToString() : null,
                            ClientUploadURL = ColumnExists(reader, "ClientUploadURL") ? reader["ClientUploadURL"]?.ToString() : null,
                            DesignerUploadURL = ColumnExists(reader, "DesignerUploadURL") ? reader["DesignerUploadURL"]?.ToString() : null,
                            CreatedAt = ColumnExists(reader, "CreatedAt") && reader["CreatedAt"] != DBNull.Value ? Convert.ToDateTime(reader["CreatedAt"]) : DateTime.MinValue,
                            Deadline = ColumnExists(reader, "Deadline") && reader["Deadline"] != DBNull.Value ? Convert.ToDateTime(reader["Deadline"]) : DateTime.MinValue
                        };
                    }
                }
            }

            return request;
        }

        public async Task<RequestAddResult> AddRequestAsync(string userToken, string uploadUrl, string description, string notes, string requestType)
        {
            var result = new RequestAddResult();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Requests_Add", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@UserToken_Pa", userToken);
                cmd.Parameters.AddWithValue("@ClientUploadURL", uploadUrl ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@Description", description ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@Notes", notes ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@RequestType", requestType ?? (object)DBNull.Value);

                SqlParameter outputParam = new SqlParameter("@RequestID", SqlDbType.Int)
                {
                    Direction = ParameterDirection.Output
                };
                cmd.Parameters.Add(outputParam);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (reader.HasRows && reader.FieldCount == 1 && reader.GetName(0).ToLower().Contains("message"))
                    {
                        if (await reader.ReadAsync())
                        {
                            result.Message = reader[0].ToString();
                        }
                    }
                }

                if (result.Message == null && outputParam.Value != DBNull.Value)
                {
                    result.RequestID = Convert.ToInt32(outputParam.Value);
                    result.Message = "Request created successfully.";
                }
            }

            return result;
        }

        public async Task<RequestUpdateResult> UpdateRequestAsync(RequestUpdateRequest updatedRequest)
        {
            var result = new RequestUpdateResult();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Requests_Update", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@UserToken", updatedRequest.userToken);
                cmd.Parameters.AddWithValue("@RequestID", updatedRequest.requestId);
                cmd.Parameters.AddWithValue("@Status", updatedRequest.status ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@UserUploadURL", updatedRequest.uploadUrl ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@Description", updatedRequest.description ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@Notes", updatedRequest.notes ?? (object)DBNull.Value);

                await conn.OpenAsync();
                int affectedRows = await cmd.ExecuteNonQueryAsync();

                if (affectedRows > 0)
                {
                    result.IsSuccess = true;
                    result.Message = "Request updated successfully.";
                }
                else
                {
                    result.IsSuccess = false;
                    result.Message = "No rows were updated. The request may be accepted, canceled, or invalid.";
                }
            }

            return result;
        }

        public async Task<AdminStatisticsResult> GetAdminStatisticsAsync(string token)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Requests_AdminStatistics", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@token_Param", token);

                await conn.OpenAsync();
                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (reader.HasRows)
                    {
                        while (await reader.ReadAsync())
                        {
                            if (reader.FieldCount == 1 && reader["message"] != DBNull.Value)
                            {
                                return new AdminStatisticsResult
                                {
                                    Message = reader["message"].ToString()
                                };
                            }

                            return new AdminStatisticsResult
                            {
                                ClientsNumber = reader["ClientsNumber"] != DBNull.Value ? Convert.ToInt32(reader["ClientsNumber"]) : 0,
                                DesignersNumber = reader["DesignersNumber"] != DBNull.Value ? Convert.ToInt32(reader["DesignersNumber"]) : 0,
                                TotalRequests = reader["TotalRequests"] != DBNull.Value ? Convert.ToInt32(reader["TotalRequests"]) : 0,
                                ComplitedRequests = reader["ComplitedRequests"] != DBNull.Value ? Convert.ToInt32(reader["ComplitedRequests"]) : 0,
                                Message = "Success"
                            };
                        }
                    }
                }
            }

            return new AdminStatisticsResult { Message = "No Data" };
        }

        public async Task<string> AssignDesignerToRequestAsync(string adminToken, int requestId, int designerId)
        {
            string resultMessage = string.Empty;

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Requests_Assign", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);
                cmd.Parameters.AddWithValue("@RequestID", requestId);
                cmd.Parameters.AddWithValue("@DesignerID", designerId);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        resultMessage = reader["message"].ToString();
                    }
                }
            }

            return resultMessage;
        }
    }
}
