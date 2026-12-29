/**
 * Core HTTP client for bilitiko-backend (FastAPI, /api/v1/).
 *
 * Auth tokens live in `HttpOnly; Secure` cookies managed by the backend and are
 * automatically attached via `credentials: 'include'`. State-changing requests
 * echo the readable `csrf_token` as `X-CSRF-Token` (double-submit pattern).
 */

import { getCsrfToken, setCsrfToken } from "../csrf";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";
const CSRF_HEADER = "X-CSRF-Token";
const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

const AUTH_ENDPOINTS_WITHOUT_RETRY = [
  "/api/v1/users/login",
  "/api/v1/users/google",
  "/api/v1/users/refresh",
  "/api/v1/users/verify-otp",
  "/api/v1/users/resend-otp",
];

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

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

export async function request<T>(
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
      const err = (await res.json()) as { detail?: string; error?: string };
      errMsg = err.detail ?? err.error ?? errMsg;
    } catch {
      // ignore non-JSON error payloads
    }
    throw new ApiError(errMsg, res.status);
  }

  // Some endpoints return 204 No Content
  const text = await res.text();
  const data = text ? (JSON.parse(text) as T) : ({} as T);
  captureCsrfFromAuthResponse(data);
  return data;
}

/**
 * Shared fetch helper for local Next.js Route Handlers (e.g. /api/crawl/*).
 */
export async function fetchLocalApi<T>(
  url: string,
  fallbackError: string,
  signal?: AbortSignal,
): Promise<T> {
  const res = await fetch(url, {
    cache: "no-store",
    signal,
  });
  if (!res.ok) {
    let errMsg = `${fallbackError} (${res.status})`;
    try {
      const err = (await res.json()) as { detail?: string };
      if (err.detail) errMsg = err.detail;
    } catch {
      // ignore non-JSON error payloads
    }
    throw new ApiError(errMsg, res.status);
  }
  return (await res.json()) as T;
}
