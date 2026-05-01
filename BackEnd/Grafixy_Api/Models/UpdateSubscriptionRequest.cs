// Models/UpdateSubscriptionRequest.cs
namespace Grafixy.WebAPI.Models
{
    public class AssignRequestDto
    {
        public string Token { get; set; }
        public int RequestID { get; set; }
        public int DesignerID { get; set; }
    }

    public class UpdateSubscriptionRequest
    {
        public string AdminToken { get; set; }
        public string CustomerEmail { get; set; }
        public string Status { get; set; }
    }
    public class SubscriptionUploadModel
    {
        public string UserToken { get; set; }
        public int PlanID { get; set; }
       
    }
    public class AddSubscriptionRequest
    {
        public string UserToken { get; set; }
        public int PlanID { get; set; }
        public string ImageUrl { get; set; }
    }

 
        public class ForgotPasswordRequest
        {
            public string Email { get; set; }
        }

    public class ChangeOldPasswordRequest
    {
        public string Token { get; set; }
        public string OldPassword { get; set; }
        public string NewPassword { get; set; }
    }


}