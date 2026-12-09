import type { NotificationPrefs } from "~/types/settings";
import { readDb, writeDb } from "./mock-db";

const DEFAULTS: NotificationPrefs = { reminders: true, streak: true, weeklyEmail: false };

export const getMockNotificationPrefs = (): NotificationPrefs => ({ ...DEFAULTS, ...readDb().notificationPrefs });

export function saveMockNotificationPrefs(prefs: NotificationPrefs): NotificationPrefs {
  writeDb({ ...readDb(), notificationPrefs: prefs });
  return prefs;
}
