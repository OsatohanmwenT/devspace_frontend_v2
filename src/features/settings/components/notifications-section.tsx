"use client";

import { useState } from "react";
import { ToggleSwitch } from "~/components/ui/toggle-switch";
import { useToast } from "~/providers/toast-provider";
import type { NotificationPrefs } from "~/types/settings";
import { saveNotificationPrefs } from "../api/settings-api";
import { NOTIFICATION_OPTIONS } from "../data/notification-options";
import { SettingsRow } from "./settings-row";
import { SettingsSection } from "./settings-section";

export function NotificationsSection({ initial }: { initial: NotificationPrefs }) {
  const toast = useToast();
  const [prefs, setPrefs] = useState(initial);

  const change = async (key: keyof NotificationPrefs, value: boolean, name: string) => {
    const previous = prefs;
    const next = { ...prefs, [key]: value };
    setPrefs(next);
    try {
      await saveNotificationPrefs(next);
      toast(`${value ? "Enabled" : "Disabled"} ${name}`);
    } catch {
      setPrefs(previous);
      toast("Couldn’t save that. Try again.");
    }
  };

  return (
    <SettingsSection id="notifications" title="Notifications" description="Control what Devspace sends you.">
      {NOTIFICATION_OPTIONS.map((option) => (
        <SettingsRow key={option.key} label={option.label} description={option.description}>
          <ToggleSwitch checked={prefs[option.key]} onChange={(value) => change(option.key, value, option.name)} label={option.label} />
        </SettingsRow>
      ))}
    </SettingsSection>
  );
}
