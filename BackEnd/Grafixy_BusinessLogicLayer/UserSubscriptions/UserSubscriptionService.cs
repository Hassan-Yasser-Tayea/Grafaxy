using DAL;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace BLL
{
    public class UserSubscriptionService
    {
        private readonly UserSubscriptionDAL _dal;

        public UserSubscriptionService(string connectionString)
        {
            _dal = new UserSubscriptionDAL(connectionString);
        }
        public bool CheckUserSubscription(string token)
        {
            if (string.IsNullOrWhiteSpace(token))
                return false;

            return _dal.IsUserSubscribed(token);
        }
        public Task<List<UserSubscription>> GetAllSubscriptionsAsync(string adminToken)
        {
            if (string.IsNullOrWhiteSpace(adminToken))
                throw new ArgumentException("Admin token is required.");

            return _dal.GetAllUserSubscriptionsAsync(adminToken);
        }

        public Task<int?> AddUserSubscriptionAsync(string userToken, int planId, string imageUrl)
        {
            if (string.IsNullOrWhiteSpace(userToken))
                throw new ArgumentException("User token is required.");

            if (planId <= 0)
                throw new ArgumentException("Invalid plan ID.");

            return _dal.AddUserSubscriptionAsync(userToken, planId, imageUrl);
        }

        public Task<string> UpdateUserSubscriptionStatusAsync(string adminToken, string customerEmail, string status)
        {
            if (string.IsNullOrWhiteSpace(adminToken))
                throw new ArgumentException("Admin token is required.");

            if (string.IsNullOrWhiteSpace(customerEmail))
                throw new ArgumentException("Customer email is required.");

            if (string.IsNullOrWhiteSpace(status))
                throw new ArgumentException("Status is required.");

            return _dal.UpdateUserSubscriptionAsync(adminToken, customerEmail, status);
        }

        public Task<UserSubscriptionData> GetSubscriptionDataAsync(string userToken)
        {
            if (string.IsNullOrWhiteSpace(userToken))
                throw new ArgumentException("User token is required.");

            return _dal.GetSubscriptionDataAsync(userToken);
        }

        public Task<string> ActivateSubscriptionAsync(int subscriptionId, string adminToken)
        {
            if (subscriptionId <= 0)
                throw new ArgumentException("Invalid subscription ID.");

            if (string.IsNullOrWhiteSpace(adminToken))
                throw new ArgumentException("Admin token is required.");

            return _dal.ActivateSubscriptionAsync(subscriptionId, adminToken);
        }
    }
}
