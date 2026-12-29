export { ApiError, request, fetchLocalApi } from "./client";
export {
  authApi,
  type AuthUser,
  type RegisterResponse,
  type OtpSentResponse,
} from "./auth";
export {
  flightsApi,
  type ApiFlight,
  type ApiPopularFlight,
  type ApiDestination,
  type ApiCity,
} from "./flights";
export {
  transportApi,
  type ApiTransportTrip,
  type ApiTransportCity,
} from "./transport";
export { staysApi, type PaginatedStaysResponse } from "./hotels";
export {
  adminApi,
  adminPanelApi,
  type ApiSeedResult,
  type AdminUser,
  type AdminStatsResponse,
  type AdminUsersListResponse,
  type AdminUserDetailResponse,
} from "./admin";
export {
  supportApi,
  type SupportTicket,
  type SupportTicketMessage,
  type SupportTicketListResponse,
} from "./support";
export {
  contactApi,
  type ContactMessage,
  type ContactReply,
  type ContactMessageListResponse,
} from "./contact";
export { insuranceApi, type ApiInsurancePlan } from "./insurance";
