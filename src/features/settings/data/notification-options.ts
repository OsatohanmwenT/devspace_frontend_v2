import type { NotificationPrefs } from "~/types/settings";

export const NOTIFICATION_OPTIONS: { key: keyof NotificationPrefs; label: string; description: string; name: string }[] = [
  { key: "reminders", label: "Daily reminders", description: "A nudge if you haven't practiced yet today.", name: "daily reminders" },
  { key: "streak", label: "Streak alerts", description: "Warn me before my streak resets.", name: "streak alerts" },
  { key: "weeklyEmail", label: "Weekly progress email", description: "A summary of your XP and completed lessons.", name: "the weekly progress email" },
];
