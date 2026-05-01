using System;
using System.Collections.Generic;
using System.Data;
using System.Threading.Tasks;
using Microsoft.Data.SqlClient;

namespace DAL
{
    public class DesignerModel
    {
        public int UserID { get; set; }
        public string FullName { get; set; }
        public string Phone { get; set; }
    }

    public class UserDto
    {
        public int UserID { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }
        public string Country { get; set; }
        public string Role { get; set; }
        public string ProfileImage { get; set; }
    }

    public class UserModel
    {
        public int UserID { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
        public string Role { get; set; }
        public string Country { get; set; }
        public string ProfileImage { get; set; }
        public string Message { get; set; }
    }

    public class ChangePasswordRequest
    {
        public string Code { get; set; }
        public string NewPassword { get; set; }
    }

    public class UserRepository
    {
        private readonly string _connectionString;

        public UserRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public async Task<string> LoginAndGenerateTokenAsync(string email, string password)
        {
            string newToken = null;

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Token_Login", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@Email", email);
                cmd.Parameters.AddWithValue("@Password", password);

                SqlParameter tokenOutput = new SqlParameter("@NewToken", SqlDbType.NVarChar, -1)
                {
                    Direction = ParameterDirection.Output
                };
                cmd.Parameters.Add(tokenOutput);

                await conn.OpenAsync();
                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (reader.HasRows)
                    {
                        while (await reader.ReadAsync())
                        {
                            string message = reader[0].ToString();
                            throw new Exception("Login failed: " + message);
                        }
                    }
                }

                if (tokenOutput.Value != DBNull.Value)
                {
                    newToken = tokenOutput.Value.ToString();
                }
            }

            return newToken;
        }

        public async Task<List<UserDto>> GetAllUsersByAdminTokenAsync(string adminToken)
        {
            var users = new List<UserDto>();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_User_GetAll", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader.GetName(0) == "Column1")
                        {
                            throw new Exception("Access Denied: " + reader[0]?.ToString());
                        }

                        users.Add(new UserDto
                        {
                            UserID = reader.GetInt32(reader.GetOrdinal("UserID")),
                            FullName = reader["FullName"]?.ToString(),
                            Email = reader["Email"]?.ToString(),
                            Phone = reader["Phone"]?.ToString(),
                            Country = reader["Country"]?.ToString(),
                            Role = reader["Role"]?.ToString(),
                            ProfileImage = reader["ProfileImage"]?.ToString()
                        });
                    }
                }
            }

            return users;
        }

        public async Task<UserDto> GetUserByIDAsync(int userID, string adminToken)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_User_GetByID", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@UserID", userID);
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader.GetName(0).ToLower() == "message")
                        {
                            throw new Exception("🚫 " + reader["Message"]?.ToString());
                        }

                        return new UserDto
                        {
                            UserID = reader.GetInt32(reader.GetOrdinal("UserID")),
                            FullName = reader["FullName"]?.ToString(),
                            Email = reader["Email"]?.ToString(),
                            Phone = reader["Phone"]?.ToString(),
                            Country = reader["Country"]?.ToString(),
                            Role = reader["Role"]?.ToString(),
                            ProfileImage = reader["ProfileImage"]?.ToString()
                        };
                    }
                }
            }

            throw new Exception("No data returned.");
        }

        public async Task<(string message, string newToken)> AddUserAsync(string fullName, string email, string passwordHash, string phone, string profileImage)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_User_Add", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@FullName", fullName);
                cmd.Parameters.AddWithValue("@Email", email);
                cmd.Parameters.AddWithValue("@PasswordHash", passwordHash);
                cmd.Parameters.AddWithValue("@Phone", phone);
                cmd.Parameters.AddWithValue("@ProfileImage", profileImage ?? (object)DBNull.Value);

                SqlParameter tokenParam = new SqlParameter("@NewToken", SqlDbType.NVarChar, -1)
                {
                    Direction = ParameterDirection.Output
                };
                cmd.Parameters.Add(tokenParam);

                await conn.OpenAsync();

                string message = "";

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        message = reader["Message"].ToString();
                    }
                }

                string newToken = tokenParam.Value != DBNull.Value ? tokenParam.Value.ToString() : null;

                return (message, newToken);
            }
        }

        public async Task<string> UpdateUserAsync(string userToken, string fullName, string email, string password, string phone, string country, string profileImage)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_User_Update", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@UserToken", userToken);
                cmd.Parameters.AddWithValue("@FullName", fullName);
                cmd.Parameters.AddWithValue("@Email", email);
                cmd.Parameters.AddWithValue("@Password", password);
                cmd.Parameters.AddWithValue("@Phone", phone);
                cmd.Parameters.AddWithValue("@Country", country);
                cmd.Parameters.AddWithValue("@ProfileImage", profileImage ?? (object)DBNull.Value);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        return reader["Message"].ToString();
                    }
                }

                return "No response.";
            }
        }

        public async Task<string> DeleteUserByIDAsync(string userID, string adminToken)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_User_Delete", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@UserID", userID);
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        return reader["Message"].ToString();
                    }
                }
            }

            return "No message returned.";
        }

        public async Task<string> ConvertClientToDesignerAsync(string UserEmail, string adminToken)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_User_ConvertToDesignerByEmail", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);
                cmd.Parameters.AddWithValue("@UserEmail", UserEmail);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        return reader["message"].ToString();
                    }
                }
            }

            return "No message returned.";
        }

        public async Task<UserModel> GetUserDataByTokenAsync(string token)
        {
            var user = new UserModel();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Token_GetUserDataByToken", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@Token", token);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        if (reader.FieldCount > 1)
                        {
                            user.UserID = Convert.ToInt32(reader["UserID"]);
                            user.FullName = reader["FullName"].ToString();
                            user.Email = reader["Email"].ToString();
                            user.Role = reader["Role"].ToString();
                            user.Country = reader["Country"].ToString();
                            user.ProfileImage = reader["ProfileImage"].ToString();
                        }
                        else
                        {
                            user.Message = reader["message"].ToString();
                        }
                    }
                }
            }

            return user;
        }

        public async Task<string> ForgotPasswordAsync(string email, string code)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_User_ForgotPassword", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@Email", email);
                cmd.Parameters.AddWithValue("@Code", code);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        return reader["message"].ToString();
                    }
                }
            }

            return "Unexpected error or no response.";
        }

        public async Task<string> ChangePasswordAsync(ChangePasswordRequest request)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_Users_ChangePassword", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@Code", request.Code);
                cmd.Parameters.AddWithValue("@NewPassword", request.NewPassword);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        return reader["message"].ToString();
                    }
                }
            }

            return "No message returned.";
        }

        public async Task<string> ChangeOldPasswordAsync(string token, string oldPassword, string newPassword)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("sp_User_ChangOldPassword", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@Token", token);
                cmd.Parameters.AddWithValue("@OldPasswrod", oldPassword);
                cmd.Parameters.AddWithValue("@NewPassword", newPassword);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        return reader["message"].ToString();
                    }
                }
            }

            return "No message returned.";
        }

        public async Task<List<DesignerModel>> GetAllDesignersAsync(string adminToken)
        {
            var designers = new List<DesignerModel>();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            using (SqlCommand cmd = new SqlCommand("SP_user_GetAllDesigners", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@AdminToken", adminToken);

                await conn.OpenAsync();

                using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        if (reader.FieldCount == 1 && reader.GetName(0) == "message")
                        {
                            throw new Exception(reader["message"].ToString());
                        }

                        designers.Add(new DesignerModel
                        {
                            UserID = Convert.ToInt32(reader["UserID"]),
                            FullName = reader["FullName"].ToString(),
                            Phone = reader["Phone"].ToString()
                        });
                    }
                }
            }

            return designers;
        }
    }
}
