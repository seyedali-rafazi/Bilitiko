import { request } from "./client";

export interface ApiSeedResult {
  success: boolean;
  elapsed_seconds: number;
  summary: Record<string, unknown>;
}

export const adminApi = {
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

  seedStatus: (adminKey: string) =>
    request<Record<string, unknown>>("/api/v1/admin/seed/status", {
      headers: { "X-Admin-Key": adminKey },
    }),
};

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
}

export interface AdminStatsResponse {
  total_users: number;
  active_users: number;
  inactive_users: number;
  super_admins_count: number;
  admins_count: number;
  regular_users_count: number;
  recent_users: AdminUser[];
}

export interface AdminUsersListResponse {
  total: number;
  skip: number;
  limit: number;
  results: AdminUser[];
}

export interface AdminUserDetailResponse {
  user: AdminUser;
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
};
