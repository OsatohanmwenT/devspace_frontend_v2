import { saveProfile } from "~/features/profile";
import { getMockProfile } from "~/mocks/profile";
import { getMockNotificationPrefs, saveMockNotificationPrefs } from "~/mocks/notification-prefs";
import type { Profile } from "~/types/profile";
import type { NotificationPrefs } from "~/types/settings";

export type SettingsData = { profile: Profile | null; notifications: NotificationPrefs };

// Reads the same mock store as home and paths, until they all move to the backend.
export async function getSettings(): Promise<SettingsData> {
  return { profile: getMockProfile(), notifications: getMockNotificationPrefs() };
}

// Mock-backed for now. When the backend exists, only this body changes.
export async function saveNotificationPrefs(prefs: NotificationPrefs): Promise<NotificationPrefs> {
  return saveMockNotificationPrefs(prefs);
}

// The daily goal lives on the onboarding profile, so changing it saves that.
export async function saveDailyMinutes(profile: Profile, dailyMinutes: number): Promise<Profile> {
  return saveProfile({ ...profile, dailyMinutes });
}
