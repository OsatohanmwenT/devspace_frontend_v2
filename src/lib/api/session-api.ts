import { apiRequest, setCsrfToken } from "./api-client";

// What GET /auth/session returns. The last three fields are null when signed
// out. No provider tokens are ever included.
export type Session = {
  authenticated: boolean;
  csrf_token: string | null;
  expires_at: string | null;
  identity: { issuer: string; subject: string } | null;
};

export async function getSession() {
  const session = await apiRequest<Session>("auth/session");
  setCsrfToken(session.authenticated ? session.csrf_token : null);
  return session;
}

export async function signOut() {
  await apiRequest<void>("auth/logout", { method: "POST" });
  setCsrfToken(null);
}

// Sign-in is a full-page navigation to the provider, never a fetch.
export const signInUrl = (returnTo: string) => `/api/backend/auth/login?return_to=${encodeURIComponent(returnTo)}`;
