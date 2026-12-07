import type { Profile } from "~/types/profile";

// The finished questionnaire, kept while the learner signs in. The backend
// checks it again on save, so nothing here is trusted.
const KEY = "devspace-onboarding-draft";

export function readDraft(): Profile | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const writeDraft = (profile: Profile) => localStorage.setItem(KEY, JSON.stringify(profile));

export const clearDraft = () => localStorage.removeItem(KEY);
