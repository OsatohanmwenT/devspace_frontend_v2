"use client";

import Link from "next/link";
import { Avatar } from "~/components/ui/avatar";
import { useSession } from "~/providers/session-provider";
import { SettingsRow } from "./settings-row";
import { SettingsSection } from "./settings-section";

// Anchor-styled buttons: these are links to other pages, not actions.
const LINK_NEUTRAL =
  "focus-ring rounded-[14px] border border-[#b8b2a8] bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 shadow-[0_4px_0_#d8d4cd] dark:border-[#666] dark:bg-[#262626] dark:text-night-ink dark:shadow-[0_4px_0_#3d3d3d]";
const LINK_PRIMARY = "focus-ring rounded-[14px] bg-brand px-4 py-2.5 text-sm font-medium text-white shadow-[0_4px_0_var(--color-brand-deep)]";

export function AccountSection() {
  const { state } = useSession();
  const signedIn = state.status === "authenticated";

  return (
    <SettingsSection id="account" title="Account" description="Your profile as other learners see it.">
      <div className="flex items-center gap-4 max-[480px]:flex-col max-[480px]:items-start">
        <Avatar seed={state.status === "authenticated" ? state.identity.subject : "you"} size="lg" />
        <div className="grid min-w-0 flex-1 gap-0.5">
          <strong className="text-[15px] font-medium text-neutral-800 dark:text-night-ink">Learner</strong>
          <span className="text-sm text-ink-soft dark:text-night-soft">{signedIn ? "Signed in" : "Not signed in"}</span>
        </div>
        <Link href="/profile" className={LINK_NEUTRAL}>
          Edit profile
        </Link>
      </div>
    </SettingsSection>
  );
}

export function PlanSection() {
  return (
    <SettingsSection id="plan" title="Premium" description="Access to learning paths.">
      <SettingsRow label="Devspace Pro" description="All regions are available for free.">
        <Link href="/plans" className={LINK_PRIMARY}>
          See plans
        </Link>
      </SettingsRow>
    </SettingsSection>
  );
}
