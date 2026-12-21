/**
 * Central API client for bilitiko-backend (FastAPI, /api/v1/).
 * Base URL is read from NEXT_PUBLIC_API_URL env var.
 */

import { getCookie } from "./cookies";
import { clearCsrfToken, getCsrfToken, setCsrfToken } from "./csrf";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

// ─── Auth model ───────────────────────────────────────────────────────────────
//
// Access/refresh tokens are issued by the backend as `HttpOnly; Secure`
// cookies (see `bilitiko-backend`'s `core/security.py`). They are NEVER
// exposed to JavaScript, so this client has no `getAccessToken`/`setTokens`
// functions anymore — the browser attaches the cookies automatically to
// every request as long as we use `credentials: 'include'`.
//
// The backend also sets a separate, readable `csrf_token` cookie. We echo
// its value back as an `X-CSRF-Token` header on state-changing requests
// (double-submit cookie pattern) so a third-party site can't rely on the
// browser silently attaching our auth cookie to a forged request.

const CSRF_COOKIE = "csrf_token";
const CSRF_HEADER = "X-CSRF-Token";
const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

// ─── Core fetch wrapper ───────────────────────────────────────────────────────

async function doFetch(path: string, options: RequestInit): Promise<Response> {
  const method = (options.method ?? "GET").toUpperCase();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (MUTATING_METHODS.has(method)) {
    const csrfToken = getCsrfToken();
    if (csrfToken) headers[CSRF_HEADER] = csrfToken;
  }

  return fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
    // Send the httpOnly auth cookies with every request, including
    // cross-site ones (frontend and backend are on different domains).
    credentials: "include",
  });
}

let refreshInFlight: Promise<boolean> | null = null;

/** POST /api/v1/users/refresh — rotates the access/refresh cookies. */
function refreshAccessToken(): Promise<boolean> {
  if (!refreshInFlight) {
    refreshInFlight = doFetch("/api/v1/users/refresh", { method: "POST" })
      .then((r) => r.ok)
      .catch(() => false)
      .finally(() => {
        refreshInFlight = null;
      });
  }
  return refreshInFlight;
}

const AUTH_ENDPOINTS_WITHOUT_RETRY = [
  "/api/v1/users/login",
  "/api/v1/users/google",
  "/api/v1/users/refresh",
  "/api/v1/users/verify-otp",
  "/api/v1/users/resend-otp",
];

function captureCsrfFromAuthResponse(data: unknown): void {
  if (
    data &&
    typeof data === "object" &&
    "csrf_token" in data &&
    typeof (data as { csrf_token?: unknown }).csrf_token === "string"
  ) {
    setCsrfToken((data as { csrf_token: string }).csrf_token);
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  allowRetry = true,
): Promise<T> {
  let res = await doFetch(path, options);

  // Transparently refresh an expired access token once, then retry.
  if (
    res.status === 401 &&
    allowRetry &&
    !AUTH_ENDPOINTS_WITHOUT_RETRY.some((p) => path.startsWith(p))
  ) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      res = await doFetch(path, options);
    }
  }

  if (!res.ok) {
    let errMsg = `API error ${res.status}`;
    try {
      const err = await res.json();
      errMsg = err.detail ?? err.error ?? errMsg;
    } catch {
      // ignore parse errors
    }
    throw new Error(errMsg);
  }

  // Some endpoints return 204 No Content
  const text = await res.text();
  const data = text ? (JSON.parse(text) as T) : ({} as T);
  captureCsrfFromAuthResponse(data);
  return data;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface AuthUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  role: 0 | 1 | 2;
  is_active?: boolean;
  is_email_verified?: boolean;
  is_staff?: boolean;
  is_superuser?: boolean;
  csrf_token?: string;
}

/** POST /api/v1/users/register  →  user object (201) */
export type RegisterResponse = AuthUser;

export interface OtpSentResponse {
  detail: string;
  cooldown_seconds: number;
}

export const authApi = {
  /** POST /api/v1/users/login  →  sets httpOnly auth cookies, returns the user profile. */
  login: (email: string, password: string) =>
    request<AuthUser>("/api/v1/users/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  /** POST /api/v1/users/google  →  exchanges Google OAuth code, sets auth cookies, returns profile. */
  googleLogin: (code: string, redirect_uri: string) =>
    request<AuthUser>("/api/v1/users/google", {
      method: "POST",
      body: JSON.stringify({ code, redirect_uri }),
    }),

  register: (data: {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    phone: string;
  }) =>
    request<RegisterResponse>("/api/v1/users/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  /** POST /api/v1/users/verify-otp  →  verifies 6-digit email OTP, sets auth cookies, returns profile. */
  verifyOtp: (email: string, code: string) =>
    request<AuthUser>("/api/v1/users/verify-otp", {
      method: "POST",
      body: JSON.stringify({ email, code }),
    }),

  /** POST /api/v1/users/resend-otp  →  sends a fresh 6-digit email OTP. */
  resendOtp: (email: string) =>
    request<OtpSentResponse>("/api/v1/users/resend-otp", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),

  /** POST /api/v1/users/refresh — rotates the access/refresh cookies. */
  refresh: () => request<AuthUser>("/api/v1/users/refresh", { method: "POST" }),

  /** POST /api/v1/users/logout — clears all auth cookies server-side. */
  logout: () =>
    request<{ detail: string }>("/api/v1/users/logout", { method: "POST" }).then(
      (res) => {
        clearCsrfToken();
        return res;
      },
    ),

  getProfile: () => request<AuthUser>("/api/v1/users/me"),

  updateProfile: (
    data: Partial<Pick<AuthUser, "first_name" | "last_name" | "phone">>,
  ) =>
    request<AuthUser>("/api/v1/users/me", {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

// ─── Flights ──────────────────────────────────────────────────────────────────

export interface ApiFlight {
  _id: number;
  airline: string;
  logo?: string;
  flight_number: string;
  origin: string;
  destination: string;
  departure_time: string;
  arrival_time: string;
  duration: string;
  price: number | string;
  available_seats: number;
  stops?: number;
  flight_class: string;
  features?: string[];
  provider_name?: string;
  provider_slug?: "alibaba" | "mrbilit" | "jabama" | "snapptrip" | "flytoday";
  booking_url?: string;
}

export interface ApiPopularFlight {
  id?: number;
  from_city: string;
  to_city: string;
  from_code: string;
  to_code: string;
  price: string;
  image?: string;
}

export interface ApiDestination {
  id?: number;
  title: string;
  subtitle: string;
  image?: string;
  destination_code: string;
}

export interface ApiCity {
  id?: number;
  code: string;
  name: string;
  airport?: string;
  province?: string;
  country?: string;
  is_popular?: boolean;
}

export const flightsApi = {
  /** GET /api/crawl/flights — live crawl from Alibaba.ir & MrBilit.com */
  search: async (
    params: {
      origin: string;
      destination: string;
      departure_date: string;
      flight_class?: string;
      passengers?: number;
      limit?: number;
    },
    signal?: AbortSignal,
  ): Promise<ApiFlight[]> => {
    const qs = new URLSearchParams({
      origin: params.origin,
      destination: params.destination,
      departure_date: params.departure_date,
      flight_class: params.flight_class ?? "economy",
      passengers: String(params.passengers ?? 1),
      limit: String(params.limit ?? 50),
    });
    const res = await fetch(`/api/crawl/flights?${qs}`, {
      cache: "no-store",
      signal,
    });
    if (!res.ok) {
      let errMsg = `خطا در دریافت پروازها (${res.status})`;
      try {
        const err = await res.json();
        errMsg = err.detail ?? errMsg;
      } catch {
        // ignore
      }
      throw new Error(errMsg);
    }
    return (await res.json()) as ApiFlight[];
  },

  /** GET /api/v1/flights/popular/routes */
  getPopular: () =>
    request<ApiPopularFlight[]>("/api/v1/flights/popular/routes"),

  /** GET /api/v1/flights/destinations/popular */
  getDestinations: () =>
    request<ApiDestination[]>("/api/v1/flights/destinations/popular"),

  /** GET /api/v1/flights/cities/all?flight_type=domestic|international|all */
  getCities: (flightType: "domestic" | "international" | "all" = "all") =>
    request<ApiCity[]>(
      `/api/v1/flights/cities/all?flight_type=${encodeURIComponent(flightType)}`,
    ),

  /** GET /api/v1/flights/cities/search?q=...&flight_type=... */
  searchCities: (
    q: string,
    flightType: "domestic" | "international" | "all" = "all",
  ) =>
    request<ApiCity[]>(
      `/api/v1/flights/cities/search?q=${encodeURIComponent(q)}&flight_type=${encodeURIComponent(flightType)}`,
    ),
};

// ─── Transport ────────────────────────────────────────────────────────────────

export interface ApiTransportTrip {
  _id: number;
  transport_type: "bus" | "train";
  company: string;
  logo?: string;
  trip_number: string;
  origin: string;
  destination: string;
  departure_time: string;
  arrival_time: string;
  duration: string;
  price: number | string;
  available_seats: number;
  features?: string[];
  provider_name?: string;
  provider_slug?: "alibaba" | "mrbilit" | "jabama" | "snapptrip" | "flytoday";
  booking_url?: string;
}

export interface ApiTransportCity {
  code?: string;
  name: string;
  airport?: string;
  province?: string;
  is_popular?: boolean;
}

export const transportApi = {
  /** GET /api/crawl/transport — live crawl from Alibaba.ir (bus & train) */
  search: async (
    params: {
      transport_type: "bus" | "train";
      origin: string;
      destination: string;
      departure_date: string;
      passengers?: number;
      limit?: number;
    },
    signal?: AbortSignal,
  ): Promise<ApiTransportTrip[]> => {
    const qs = new URLSearchParams({
      transport_type: params.transport_type,
      origin: params.origin,
      destination: params.destination,
      departure_date: params.departure_date,
      passengers: String(params.passengers ?? 1),
      limit: String(params.limit ?? 40),
    });
    const res = await fetch(`/api/crawl/transport?${qs}`, {
      cache: "no-store",
      signal,
    });
    if (!res.ok) {
      let errMsg = `خطا در دریافت بلیط‌ها (${res.status})`;
      try {
        const err = await res.json();
        errMsg = err.detail ?? errMsg;
      } catch {
        // ignore
      }
      throw new Error(errMsg);
    }
    return (await res.json()) as ApiTransportTrip[];
  },

  /** GET /api/v1/transport/cities/all?transport_type=bus */
  getCities: (transport_type?: "bus" | "train") => {
    const qs = transport_type ? `?transport_type=${transport_type}` : "";
    return request<ApiTransportCity[]>(`/api/v1/transport/cities/all${qs}`);
  },

  /** GET /api/v1/transport/cities/search?q=تهران&transport_type=bus */
  searchCities: (q: string, transport_type?: "bus" | "train") => {
    const qs = new URLSearchParams({ q });
    if (transport_type) qs.set("transport_type", transport_type);
    return request<ApiTransportCity[]>(`/api/v1/transport/cities/search?${qs}`);
  },
};

// ─── Admin ────────────────────────────────────────────────────────────────────

export interface ApiSeedResult {
  success: boolean;
  elapsed_seconds: number;
  summary: Record<string, unknown>;
}

export const adminApi = {
  /**
   * POST /api/v1/admin/seed
   * Generates flights, buses and trains for all city permutations.
   * Requires X-Admin-Key header matching SECRET_KEY in backend .env
   */
  seed: (
    adminKey: string,
    params: { days?: number; trips_per_pair?: number; clean?: boolean } = {},
  ) =>
    request<ApiSeedResult>("/api/v1/admin/seed", {
      method: "POST",
      headers: { "X-Admin-Key": adminKey },
      body: JSON.stringify({
        days: params.days ?? 14,
        trips_per_pair: params.trips_per_pair ?? 3,
        clean: params.clean ?? false,
      }),
    }),

  /** GET /api/v1/admin/seed/status */
  seedStatus: (adminKey: string) =>
    request<Record<string, unknown>>("/api/v1/admin/seed/status", {
      headers: { "X-Admin-Key": adminKey },
    }),
};

// ─── Insurance ────────────────────────────────────────────────────────────────

export interface ApiInsurancePlan {
  _id: number;
  title: string;
  price: number | string;
  coverage: string;
  popular?: boolean;
  features?: string[];
}

export interface ApiInsuranceBookingResponse {
  id: string;
  tracking_code: string;
  status: string;
  plan_id: string;
  plan_title: string;
  plan_price: number;
  plan_coverage: string;
  first_name: string;
  last_name: string;
  destination: string;
  start_date: string;
  end_date: string;
  created_at: string;
}

export const insuranceApi = {
  /** GET /api/v1/insurance/plans */
  getPlans: () => request<ApiInsurancePlan[]>("/api/v1/insurance/plans"),

  /** GET /api/v1/insurance/plans/:id */
  getPlan: (planId: string) =>
    request<ApiInsurancePlan>(`/api/v1/insurance/plans/${planId}`),

  /** POST /api/v1/insurance/bookings */
  createBooking: (data: {
    plan_id: string;
    first_name: string;
    last_name: string;
    national_id: string;
    birth_date: string;
    destination: string;
    start_date: string;
    end_date: string;
    phone: string;
    email: string;
  }) =>
    request<ApiInsuranceBookingResponse>("/api/v1/insurance/bookings", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getMyBookings: () =>
    request<ApiInsuranceBookingResponse[]>(
      "/api/v1/insurance/bookings/my-bookings",
    ),
};

// ─── Bookings ─────────────────────────────────────────────────────────────────

export interface ApiPassenger {
  first_name: string;
  last_name: string;
  national_id: string;
  birth_date: string;
  gender: "male" | "female";
}

export interface ApiBookingResponse {
  _id: string;
  tracking_code: string;
  booking_type: string;
  status: string;
  total_price: number | string;
  created_at: string;
  // flight / transport detail fields (may be absent on older records)
  flight_id?: string;
  transport_trip_id?: string;
  passengers?: ApiPassenger[];
  contact_email?: string;
  contact_phone?: string;
  seat_numbers?: string[];
}

export const bookingsApi = {
  /**
   * POST /api/v1/bookings/
   * Works for both guests (no auth header) and authenticated users.
   * flight bookings: send { booking_type: 'flight', flight_id, ... }
   * bus/train: send { booking_type: 'bus'|'train', transport_trip_id, ... }
   */
  create: (data: {
    booking_type: "flight" | "bus" | "train";
    flight_id?: number;
    transport_trip_id?: number;
    passengers: ApiPassenger[];
    contact_email: string;
    contact_phone: string;
    total_price: number;
    seat_numbers?: string[];
  }) =>
    request<ApiBookingResponse>("/api/v1/bookings/", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  /** GET /api/v1/bookings/my-bookings  (auth required) */
  getMyBookings: () =>
    request<ApiBookingResponse[]>("/api/v1/bookings/my-bookings"),

  /** GET /api/v1/bookings/track/:tracking_code  (public) */
  trackBooking: (trackingCode: string) =>
    request<ApiBookingResponse>(`/api/v1/bookings/track/${trackingCode}`),

  /** PUT /api/v1/bookings/:id/cancel  (auth required) */
  cancelBooking: (bookingId: number) =>
    request<ApiBookingResponse>(`/api/v1/bookings/${bookingId}/cancel`, {
      method: "PUT",
    }),
};

// ─── Admin Panel ──────────────────────────────────────────────────────────────

export interface AdminUser {
  id: string;
  email: string;
  phone?: string | null;
  first_name: string;
  last_name: string;
  role: 0 | 1 | 2;
  is_active: boolean;
  auth_provider: string;
  date_joined: string | null;
  last_login: string | null;
  bookings_count: number;
  total_spent: number;
}

export interface AdminBooking {
  id: string;
  user_id?: string | null;
  user_name?: string | null;
  user_email?: string | null;
  booking_type: "flight" | "bus" | "train" | string;
  tracking_code: string;
  contact_email: string;
  contact_phone: string;
  passengers_count: number;
  total_price: number;
  status: "pending" | "confirmed" | "cancelled" | string;
  seat_numbers: string[];
  created_at: string | null;
}

export interface AdminStatsResponse {
  total_users: number;
  active_users: number;
  inactive_users: number;
  super_admins_count: number;
  admins_count: number;
  regular_users_count: number;
  total_bookings: number;
  confirmed_bookings: number;
  pending_bookings: number;
  cancelled_bookings: number;
  total_revenue: number;
  today_revenue: number;
  month_revenue: number;
  bookings_by_type: {
    flight: number;
    bus: number;
    train: number;
  };
  recent_users: AdminUser[];
  recent_bookings: AdminBooking[];
}

export interface AdminUsersListResponse {
  total: number;
  skip: number;
  limit: number;
  results: AdminUser[];
}

export interface AdminBookingsListResponse {
  total: number;
  skip: number;
  limit: number;
  results: AdminBooking[];
}

export interface AdminUserDetailResponse {
  user: AdminUser;
  bookings: AdminBooking[];
}

export const adminPanelApi = {
  getStats: () => request<AdminStatsResponse>("/api/v1/admin/panel/stats"),

  getUsers: (params?: {
    search?: string;
    role?: 0 | 1 | 2 | null;
    is_active?: boolean | null;
    skip?: number;
    limit?: number;
  }) => {
    const qs = new URLSearchParams();
    if (params?.search) qs.set("search", params.search);
    if (params?.role !== undefined && params?.role !== null)
      qs.set("role", String(params.role));
    if (params?.is_active !== undefined && params?.is_active !== null)
      qs.set("is_active", String(params.is_active));
    if (params?.skip !== undefined) qs.set("skip", String(params.skip));
    if (params?.limit !== undefined) qs.set("limit", String(params.limit));
    const query = qs.toString();
    return request<AdminUsersListResponse>(
      `/api/v1/admin/panel/users${query ? `?${query}` : ""}`,
    );
  },

  getUserDetail: (userId: string) =>
    request<AdminUserDetailResponse>(`/api/v1/admin/panel/users/${userId}`),

  updateUserRole: (userId: string, role: 1 | 2) =>
    request<{ success: boolean; user: AdminUser }>(
      `/api/v1/admin/panel/users/${userId}/role`,
      {
        method: "PATCH",
        body: JSON.stringify({ role }),
      },
    ),

  updateUserStatus: (userId: string, is_active: boolean) =>
    request<{ success: boolean; user: AdminUser }>(
      `/api/v1/admin/panel/users/${userId}/status`,
      {
        method: "PATCH",
        body: JSON.stringify({ is_active }),
      },
    ),

  getBookings: (params?: {
    search?: string;
    status?: string;
    booking_type?: string;
    skip?: number;
    limit?: number;
  }) => {
    const qs = new URLSearchParams();
    if (params?.search) qs.set("search", params.search);
    if (params?.status) qs.set("status", params.status);
    if (params?.booking_type) qs.set("booking_type", params.booking_type);
    if (params?.skip !== undefined) qs.set("skip", String(params.skip));
    if (params?.limit !== undefined) qs.set("limit", String(params.limit));
    const query = qs.toString();
    return request<AdminBookingsListResponse>(
      `/api/v1/admin/panel/bookings${query ? `?${query}` : ""}`,
    );
  },
};

// ─── Support Tickets ──────────────────────────────────────────────────────────

export interface SupportTicketMessage {
  id: string;
  sender_role: "user" | "admin";
  sender_name: string;
  sender_email?: string | null;
  body: string;
  created_at: string;
}

export interface SupportTicket {
  id: string;
  ticket_number: string;
  user_id?: string | null;
  name: string;
  email: string;
  subject: string;
  status: "open" | "answered" | "closed";
  messages: SupportTicketMessage[];
  created_at: string;
  updated_at: string;
  closed_at?: string | null;
  closed_by?: string | null;
}

export interface SupportTicketListResponse {
  total: number;
  results: SupportTicket[];
}

export const supportApi = {
  /** POST /api/v1/support/tickets — authenticated users only (from /profile?tab=support) */
  createTicket: (data: { subject: string; message: string }) =>
    request<SupportTicket>("/api/v1/support/tickets", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  /** GET /api/v1/support/my-tickets — authenticated user's own tickets */
  getMyTickets: () =>
    request<SupportTicketListResponse>("/api/v1/support/my-tickets"),

  /** POST /api/v1/support/tickets/:id/reply — user replies to their own ticket */
  replyAsUser: (ticketId: string, message: string) =>
    request<SupportTicket>(`/api/v1/support/tickets/${ticketId}/reply`, {
      method: "POST",
      body: JSON.stringify({ message }),
    }),

  /** GET /api/v1/support/admin/tickets — admin lists all support tickets */
  adminGetTickets: (params?: {
    search?: string;
    status?: string;
    skip?: number;
    limit?: number;
  }) => {
    const qs = new URLSearchParams();
    if (params?.search) qs.set("search", params.search);
    if (params?.status) qs.set("status", params.status);
    if (params?.skip !== undefined) qs.set("skip", String(params.skip));
    if (params?.limit !== undefined) qs.set("limit", String(params.limit));
    const query = qs.toString();
    return request<SupportTicketListResponse>(
      `/api/v1/support/admin/tickets${query ? `?${query}` : ""}`,
    );
  },

  /** POST /api/v1/support/admin/tickets/:id/reply — admin replies to a ticket */
  adminReply: (ticketId: string, message: string) =>
    request<SupportTicket>(`/api/v1/support/admin/tickets/${ticketId}/reply`, {
      method: "POST",
      body: JSON.stringify({ message }),
    }),

  /** PATCH /api/v1/support/admin/tickets/:id/status — admin closes or reopens a ticket */
  adminUpdateStatus: (
    ticketId: string,
    status: "open" | "answered" | "closed",
  ) =>
    request<SupportTicket>(`/api/v1/support/admin/tickets/${ticketId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};

// ─── Contact (Email Support from /contact) ────────────────────────────────────

export interface ContactReply {
  id: string;
  admin_name: string;
  admin_email?: string | null;
  body: string;
  sent_at: string;
}

export interface ContactMessage {
  id: string;
  reference_code: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "replied" | "closed";
  replies: ContactReply[];
  created_at: string;
  updated_at: string;
  closed_at?: string | null;
  closed_by?: string | null;
}

export interface ContactMessageListResponse {
  total: number;
  results: ContactMessage[];
}

export const contactApi = {
  /** POST /api/v1/contact/messages — public email-support form on /contact */
  createMessage: (data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) =>
    request<ContactMessage>("/api/v1/contact/messages", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  /** GET /api/v1/contact/admin/messages — admin lists all /contact email messages */
  adminGetMessages: (params?: {
    search?: string;
    status?: string;
    skip?: number;
    limit?: number;
  }) => {
    const qs = new URLSearchParams();
    if (params?.search) qs.set("search", params.search);
    if (params?.status) qs.set("status", params.status);
    if (params?.skip !== undefined) qs.set("skip", String(params.skip));
    if (params?.limit !== undefined) qs.set("limit", String(params.limit));
    const query = qs.toString();
    return request<ContactMessageListResponse>(
      `/api/v1/contact/admin/messages${query ? `?${query}` : ""}`,
    );
  },

  /** POST /api/v1/contact/admin/messages/:id/reply — admin sends email reply via Resend */
  adminReply: (messageId: string, message: string) =>
    request<ContactMessage>(`/api/v1/contact/admin/messages/${messageId}/reply`, {
      method: "POST",
      body: JSON.stringify({ message }),
    }),

  /** PATCH /api/v1/contact/admin/messages/:id/status — admin closes or reopens a contact message */
  adminUpdateStatus: (
    messageId: string,
    status: "new" | "replied" | "closed",
  ) =>
    request<ContactMessage>(
      `/api/v1/contact/admin/messages/${messageId}/status`,
      {
        method: "PATCH",
        body: JSON.stringify({ status }),
      },
    ),
};
