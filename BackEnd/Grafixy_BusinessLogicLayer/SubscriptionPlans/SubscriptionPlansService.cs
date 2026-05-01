using DAL;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace BLL
{
    public class SubscriptionPlanService
    {
        private readonly SubscriptionPlansRepository _repository;

        public SubscriptionPlanService(string connectionString)
        {
            _repository = new SubscriptionPlansRepository(connectionString);
        }

        public Task<List<SubscriptionPlanDto>> GetAllPlansAsync()
        {
            return _repository.GetAllPlansAsync();
        }

        public Task<SubscriptionPlanDto> GetPlanByIdAsync(int planId)
        {
            return _repository.GetPlanByIDAsync(planId);
        }

        public Task<object> AddPlanAsync(string adminToken, string planName, decimal price, int maxDesigns, string deliveryTimeRange, int maxRevisions, bool unlimitedDesigns, bool unlimitedRevisions)
        {
            // ممكن تعمل تحقق مثلاً من القيم:
            if (string.IsNullOrWhiteSpace(planName))
                throw new ArgumentException("Plan name is required.");

            if (price < 0)
                throw new ArgumentException("Price cannot be negative.");

            return _repository.AddSubscriptionPlanAsync(adminToken, planName, price, maxDesigns, deliveryTimeRange, maxRevisions, unlimitedDesigns, unlimitedRevisions);
        }

        public Task<string> UpdatePlanAsync(string adminToken, int planId, string planName, decimal price, int maxDesigns, string deliveryTimeRange, int maxRevisions, bool unlimitedDesigns, bool unlimitedRevisions)
        {
            if (planId <= 0)
                throw new ArgumentException("Invalid Plan ID.");

            return _repository.UpdateSubscriptionPlanAsync(adminToken, planId, planName, price, maxDesigns, deliveryTimeRange, maxRevisions, unlimitedDesigns, unlimitedRevisions);
        }

        public Task<string> DeletePlanAsync(string adminToken, int planId)
        {
            if (planId <= 0)
                throw new ArgumentException("Invalid Plan ID.");

            return _repository.DeleteSubscriptionPlanAsync(adminToken, planId);
        }
    }
}
