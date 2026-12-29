import { request } from "./client";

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
  /** POST /api/v1/support/tickets — authenticated users only */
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
