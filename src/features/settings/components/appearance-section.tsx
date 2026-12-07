"use client";

import { useTheme } from "~/hooks/use-theme";
import type { Theme } from "~/lib/theme";
import { SettingsSection } from "./settings-section";

const OPTIONS: { value: Theme; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export function AppearanceSection() {
  const { theme, setTheme } = useTheme();

  return (
    <SettingsSection id="appearance" title="Appearance" description="Choose how Devspace looks on this device.">
      <div className="flex gap-2 rounded-2xl bg-[#f1efe9] p-1 dark:bg-[#1a1a1a]" role="radiogroup" aria-label="Theme">
        {OPTIONS.map((option) => {
          const active = theme === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(option.value)}
              className={`focus-ring flex-1 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                active ? "bg-brand text-white" : "text-ink-soft hover:text-neutral-800 dark:text-night-soft dark:hover:text-night-ink"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </SettingsSection>
  );
}
