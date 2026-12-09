import type { ReactNode } from "react";

type SettingsSectionProps = { id: string; title: string; description?: string; children: ReactNode };

// One titled card on the settings page. Its id is the anchor the side nav jumps to.
export function SettingsSection({ id, title, description, children }: SettingsSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-8 gap-5 rounded-3xl bg-white p-6 shadow-[0_1px_3px_rgba(20,20,20,0.06)] max-tab:p-5 dark:bg-night-card dark:shadow-none"
    >
      <div className="grid gap-1">
        <h2 id={`${id}-title`} className="m-0 text-xl font-semibold text-neutral-800 dark:text-night-ink">
          {title}
        </h2>
        {description && <p className="m-0 text-sm leading-normal text-ink-soft dark:text-night-soft">{description}</p>}
      </div>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}
