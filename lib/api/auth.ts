import { clearCsrfToken } from "../csrf";
import { request } from "./client";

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
