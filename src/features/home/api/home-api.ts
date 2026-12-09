import { apiRequest } from "~/lib/api/api-client";
import { isApiError } from "~/lib/api/api-error";
import type { HomeData } from "~/types/home";
import { mapHome, type BackendHome } from "../lib/map-home";

// Home as the server sees it. A learner with no saved account has no Home, so
// that (and being signed out) returns null. Anything else is a real failure.
export async function getHome(): Promise<HomeData | null> {
  try {
    return mapHome(await apiRequest<BackendHome>("learners/me/home"));
  } catch (error) {
    if (isApiError(error, "PROFILE_NOT_FOUND") || (isApiError(error) && error.status === 401)) return null;
    throw error;
  }
}
