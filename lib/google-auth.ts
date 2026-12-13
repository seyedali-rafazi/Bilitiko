const STATE_STORAGE_KEY = 'bilitiko_google_oauth_state';
const RETURN_URL_STORAGE_KEY = 'bilitiko_google_oauth_return';

export function getGoogleClientId(): string {
  return (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? '').trim();
}

export function getGoogleRedirectUri(): string {
  if (typeof window === 'undefined') return '';
  return `${window.location.origin}/auth/google/callback`;
}

function generateStateToken(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Starts the Google OAuth 2.0 Authorization Code flow.
 * Returns false if NEXT_PUBLIC_GOOGLE_CLIENT_ID is not configured.
 */
export function startGoogleOAuth(returnUrl = '/profile'): boolean {
  const clientId = getGoogleClientId();
  if (!clientId) return false;

  const state = generateStateToken();
  sessionStorage.setItem(STATE_STORAGE_KEY, state);
  sessionStorage.setItem(RETURN_URL_STORAGE_KEY, returnUrl);

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: getGoogleRedirectUri(),
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  });

  window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  return true;
}

export function consumeGoogleOAuthState(returnedState: string | null): {
  valid: boolean;
  returnUrl: string;
} {
  const expectedState = sessionStorage.getItem(STATE_STORAGE_KEY);
  const returnUrl = sessionStorage.getItem(RETURN_URL_STORAGE_KEY) || '/profile';

  sessionStorage.removeItem(STATE_STORAGE_KEY);
  sessionStorage.removeItem(RETURN_URL_STORAGE_KEY);

  return {
    valid: Boolean(expectedState && returnedState && expectedState === returnedState),
    returnUrl,
  };
}
