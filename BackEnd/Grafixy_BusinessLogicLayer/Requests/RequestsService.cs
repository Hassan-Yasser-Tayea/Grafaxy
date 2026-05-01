using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using DAL;

namespace BLL
{
    public class RequestService
    {
        private readonly RequestsRepository _requestsRepository;

        public RequestService(string connectionString)
        {
            _requestsRepository = new RequestsRepository(connectionString);
        }

        public async Task<List<RequestModel>> GetAllRequestsAsync(string userToken)
        {
            if (string.IsNullOrWhiteSpace(userToken))
                throw new ArgumentException("User token is required.");

            return await _requestsRepository.GetAllRequestsAsync(userToken);
        }

        public async Task<RequestAvailabilityDTO> GetUserRequestAvailabilityAsync(string userToken)
        {
            if (string.IsNullOrWhiteSpace(userToken))
                throw new ArgumentException("User token is required");
            RequestAvailabilityDTO dto = await _requestsRepository.GetRequestAvailabilityAsync(userToken);

            if(dto.AvailableDesigns < 0)
            {
                dto.AvailableDesigns = 0;
            }
            if(dto.AvailableRevisions < 0)
            {
                dto.AvailableRevisions = 0;
            }

            return dto;
        }

        /// <summary>
        /// Check if user exceeded request limits
        /// </summary>
        public async Task<(bool isExceeded, string message)> CheckIfUserExceededLimitsAsync(string userToken)
        {
            var availability = await GetUserRequestAvailabilityAsync(userToken);

            bool exceededDesigns = !availability.UnlimitedDesigns && availability.AvailableDesigns <= 0;
            bool exceededRevisions = !availability.UnlimitedRevisions && availability.AvailableRevisions <= 0;

            if (exceededDesigns && exceededRevisions)
            {
                return (true, "You have exceeded your allowed designs and revisions.");
            }
            else if (exceededDesigns)
            {
                return (true, "You have exceeded your allowed designs.");
            }
            else if (exceededRevisions)
            {
                return (true, "You have exceeded your allowed revisions.");
            }

            return (false, "");
        }

        public async Task<RequestModel> GetRequestByIdAsync(string userToken, int requestId)
        {
            if (string.IsNullOrWhiteSpace(userToken) || requestId <= 0)
                throw new ArgumentException("Invalid input.");

            return await _requestsRepository.GetRequestByIDAsync(userToken, requestId);
        }

        public async Task<RequestAddResult> AddRequestAsync(string userToken, string uploadUrl, string description, string notes, string requestType)
        {
            if (string.IsNullOrWhiteSpace(userToken))
                return new RequestAddResult { Message = "User token is required." };


            RequestAvailabilityDTO dto = await _requestsRepository.GetRequestAvailabilityAsync(userToken);

            if ((dto.UnlimitedRevisions == true || dto.AvailableRevisions > 0) && requestType == "new Revision")
            {
                return await _requestsRepository.AddRequestAsync(userToken, uploadUrl, description, notes, requestType);
            }
            else if ((dto.UnlimitedDesigns == true || dto.AvailableDesigns > 0) && requestType == "new design")
            {
                return await _requestsRepository.AddRequestAsync(userToken, uploadUrl, description, notes, requestType);
            }
            else if (
                     dto.UnlimitedDesigns == false && dto.AvailableDesigns <= 0 && requestType == "new design"
                   )
            {
                return new RequestAddResult { Message = "You have exceeded your allowed limit of designs ", RequestID = -1 };
            }
            else if (
                    dto.UnlimitedRevisions == false  && dto.AvailableRevisions <= 0 && requestType=="new Revision"
                   )
            {
                return new RequestAddResult { Message = "You have exceeded your allowed limit of  revisions", RequestID = -1 };
            }
            else if (
                    dto.UnlimitedRevisions == false && dto.UnlimitedDesigns == false &&
                    dto.AvailableDesigns <= 0 && dto.AvailableRevisions <= 0
                   )
            {
                return new RequestAddResult { Message = "You have exceeded your allowed limit of designs and revisions", RequestID = -1 };
            }
            else
            {
                return new RequestAddResult { Message = "Please Try Again Later", RequestID = -1 };
            }
        }

        public async Task<RequestUpdateResult> UpdateRequestAsync(RequestUpdateRequest updatedRequest)
        {
            if (string.IsNullOrWhiteSpace(updatedRequest.userToken) || updatedRequest.requestId <= 0)
                return new RequestUpdateResult { IsSuccess = false, Message = "Invalid input." };

            return await _requestsRepository.UpdateRequestAsync(updatedRequest);
        }

        public async Task<AdminStatisticsResult> GetAdminStatisticsAsync(string token)
        {
            if (string.IsNullOrWhiteSpace(token))
                return new AdminStatisticsResult { Message = "Token is required." };

            return await _requestsRepository.GetAdminStatisticsAsync(token);
        }

        public async Task<string> AssignDesignerToRequestAsync(string adminToken, int requestId, int designerId)
        {
            if (string.IsNullOrWhiteSpace(adminToken) || requestId <= 0 || designerId <= 0)
                return "Invalid input.";

            return await _requestsRepository.AssignDesignerToRequestAsync(adminToken, requestId, designerId);
        }
    }
}
