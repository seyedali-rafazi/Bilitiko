import type { UserSession } from "./types";

// NOTE: auth tokens are no longer handled here (or anywhere in frontend
// code) — they live in HttpOnly cookies set directly by the backend. This
// module only caches non-sensitive profile info (name/email/phone) for fast
// UI rendering; the real source of truth for "am I logged in" is whatever
// the backend's `/api/v1/users/me` endpoint says (see `AuthProvider`).

const USER_KEY = "bilito-user-session";

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  return localStorage;
}

function migrateFromSessionStorage(key: string) {
  if (typeof window === "undefined") return;
  const legacy = sessionStorage.getItem(key);
  if (legacy && !localStorage.getItem(key)) {
    localStorage.setItem(key, legacy);
    sessionStorage.removeItem(key);
  }
}

function readJSON<T>(key: string, fallback: T): T {
  const storage = getStorage();
  if (!storage) return fallback;
  migrateFromSessionStorage(key);
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  const storage = getStorage();
  if (!storage) return;
  storage.setItem(key, JSON.stringify(value));
}

function removeKey(key: string) {
  const storage = getStorage();
  if (!storage) return;
  storage.removeItem(key);
  sessionStorage.removeItem(key);
}

export function getUser(): UserSession | null {
  return readJSON<UserSession | null>(USER_KEY, null);
}

export function setUser(user: UserSession) {
  writeJSON(USER_KEY, user);
}

export function clearUser() {
  removeKey(USER_KEY);
}

/**
 * Local, non-authoritative hint only — based on the cached profile, not on
 * verifying the (inaccessible, HttpOnly) auth cookie. Good enough for
 * optimistic UI branches (e.g. "skip the login redirect if we already look
 * logged in"), but real authorization always happens server-side. Use
 * `useAuth().isLoggedIn` from `AuthProvider` when you need the verified
 * state.
 */
export function isLoggedIn(): boolean {
  return getUser() !== null;
}

export function getUserDisplayName(user: UserSession | null): string {
  if (!user) return "کاربر مهمان";
  return `${user.firstName} ${user.lastName}`.trim() || "کاربر بیلیتیکو";
}

export function getUserInitials(user: UserSession | null): string {
  if (!user) return "ب";
  const f = user.firstName?.charAt(0) ?? "";
  const l = user.lastName?.charAt(0) ?? "";
  return (f + l).trim() || user.phone.slice(-2);
}
