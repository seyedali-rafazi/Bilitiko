import { request } from "./client";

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
