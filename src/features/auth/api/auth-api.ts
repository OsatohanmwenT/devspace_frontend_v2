import { signInUrl } from "~/lib/api/session-api";

export type SocialProvider = "github" | "google" | "microsoft";

// Mock: the backend will email the sign-in link and answer here. Until then it
// just takes a moment and accepts the address.
export async function requestEmailSignIn(email: string) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { email };
}

// Like any sign-in, a full-page navigation to the provider, never a fetch.
export const socialSignInUrl = (provider: SocialProvider, returnTo: string) => `${signInUrl(returnTo)}&provider=${provider}`;
