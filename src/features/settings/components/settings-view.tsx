"use client";

import { useLoad } from "~/hooks/use-load";
import { getSettings, type SettingsData } from "../api/settings-api";
import { AccountActionsSection } from "./account-actions-section";
import { AccountSection, PlanSection } from "./account-section";
import { AppearanceSection } from "./appearance-section";
import { LearningSection } from "./learning-section";
import { NotificationsSection } from "./notifications-section";
import { PageLoader } from "~/components/ui/spinner";

const SECTIONS = [
  { id: "account", label: "Account" },
  { id: "plan", label: "Premium" },
  { id: "appearance", label: "Appearance" },
  { id: "notifications", label: "Notifications" },
  { id: "learning", label: "Learning" },
  { id: "actions", label: "Account actions" },
];

function SettingsContent({ data }: { data: SettingsData }) {
  return (
    <main className="mx-auto grid w-[min(100%,1160px)] gap-8 px-[22px] pt-8 pb-16 max-[900px]:px-[18px] max-tab:gap-6 max-tab:pt-6" aria-labelledby="settings-title">
      <header className="grid max-w-[680px] gap-1.5">
        <h1 id="settings-title" className="text-3xl font-medium text-neutral-800 dark:text-night-ink">
          Settings
        </h1>
        <p className="text-[17px] leading-normal text-ink-soft dark:text-night-soft">Manage your account, appearance, and learning preferences.</p>
      </header>

      <div className="grid grid-cols-[180px_minmax(0,720px)] items-start gap-10 max-tab:grid-cols-1 max-tab:gap-6">
        <nav className="sticky top-24 grid gap-1 max-tab:hidden" aria-label="Settings sections">
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="focus-ring rounded-lg px-3 py-2 text-sm font-medium text-ink-soft hover:bg-black/5 hover:text-neutral-800 dark:text-night-soft dark:hover:bg-white/5 dark:hover:text-night-ink"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="grid min-w-0 gap-6">
          <AccountSection />
          <PlanSection />
          <AppearanceSection />
          <NotificationsSection initial={data.notifications} />
          <LearningSection profile={data.profile} />
          <AccountActionsSection />
        </div>
      </div>
    </main>
  );
}

export function SettingsView() {
  const result = useLoad(getSettings);

  if (result.status === "loading") return <PageLoader />;
  if (result.status === "error") {
    return (
      <main className="mx-auto grid min-h-[60vh] max-w-[700px] content-center gap-2 px-5 text-neutral-800 dark:text-night-ink">
        <h1 className="text-2xl font-semibold">Settings aren’t available right now</h1>
        <p className="text-ink-soft dark:text-night-soft">Check your connection and reload the page.</p>
      </main>
    );
  }
  return <SettingsContent data={result.data} />;
}
