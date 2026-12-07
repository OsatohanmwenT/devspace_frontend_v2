import { saveMockProfile } from "~/mocks/profile";
import { apiRequest } from "~/lib/api/api-client";
import { isApiError } from "~/lib/api/api-error";
import type { Profile } from "~/types/profile";

// Pins the questionnaire the backend validates against (frontend commit 6819cfb).
// Changing onboarding options or buildProfile needs a new version agreed with
// the backend first.
const CONTRACT_VERSION = "frontend-6819cfb-v1";
const ONBOARDING = "learners/me/onboarding";

const ACCOUNT = "learners/me/profile";
// The backend requires a name on the account but onboarding never asks for one.
// Its own league lists use the same word for a blank name.
const DEFAULT_NAME = "Learner";

type OnboardingResponse = { profile: Profile; availability: { canonicalPathId: string | null } };
type Account = { display_name: string; daily_minutes: number; timezone: string };

// Home, paths and lessons still read the mock store until they move to the
// backend, so the server's answer is mirrored there. Remove with mocks/.
const mirror = (profile: Profile | null) => void saveMockProfile(profile);

// The saved questionnaire, or null when the learner has none or is signed out.
// Any other failure throws: an unreachable backend is not "no profile".
export async function getProfile(): Promise<Profile | null> {
  try {
    const { profile } = await apiRequest<OnboardingResponse>(ONBOARDING);
    mirror(profile);
    return profile;
  } catch (error) {
    if (!isApiError(error, "ONBOARDING_NOT_FOUND") && !(isApiError(error) && error.status === 401)) throw error;
    mirror(null);
    return null;
  }
}

// Onboarding stores preferences only. Home needs the account's active path, so
// set it to the path the backend recognises for this learner's answers.
async function activatePath(pathId: string) {
  const account = await apiRequest<Account>(ACCOUNT);
  await apiRequest(ACCOUNT, {
    method: "PUT",
    body: {
      display_name: account.display_name || DEFAULT_NAME,
      daily_minutes: account.daily_minutes,
      timezone: account.timezone,
      active_path_id: pathId,
    },
  });
}

// Requires a signed-in learner. Throws if the backend rejects or cannot be reached.
export async function saveProfile(profile: Profile): Promise<Profile> {
  const saved = await apiRequest<OnboardingResponse>(ONBOARDING, {
    method: "PUT",
    body: { contractVersion: CONTRACT_VERSION, profile, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone },
  });
  if (saved.availability.canonicalPathId) await activatePath(saved.availability.canonicalPathId);
  mirror(saved.profile);
  return saved.profile;
}
