import type { ProfileDetails } from "~/types/profile-details";
import { readDb, writeDb } from "./mock-db";

export const EMPTY_PROFILE_DETAILS: ProfileDetails = {
  name: "",
  headline: "",
  bio: "",
  pronouns: "",
  availability: null,
  contact: { email: "", phone: "", location: "", website: "", github: "", linkedin: "", x: "", showEmail: false, showPhone: false },
  bannerTheme: null,
  featuredBadges: [],
};

export const getMockProfileDetails = (): ProfileDetails => ({ ...EMPTY_PROFILE_DETAILS, ...readDb().profileDetails });

export function saveMockProfileDetails(changes: Partial<ProfileDetails>): ProfileDetails {
  const details = { ...getMockProfileDetails(), ...changes };
  writeDb({ ...readDb(), profileDetails: details });
  return details;
}
