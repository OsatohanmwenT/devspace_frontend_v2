import type { ReactNode } from "react";

type SettingsRowProps = { label: string; description?: string; children?: ReactNode };

// A label and what it does, with its control on the right.
export function SettingsRow({ label, description, children }: SettingsRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-line pt-4 first:border-t-0 first:pt-0 max-[480px]:flex-col max-[480px]:items-start dark:border-night-line">
      <div className="grid min-w-0 gap-0.5">
        <strong className="text-[15px] font-medium text-neutral-800 dark:text-night-ink">{label}</strong>
        {description && <span className="text-[13px] leading-snug text-ink-soft dark:text-night-soft">{description}</span>}
      </div>
      <div className="flex-none">{children}</div>
    </div>
  );
}
