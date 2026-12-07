"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getProfile } from "~/features/profile";
import { getProgressSummary } from "~/features/progress";
import { useLoad } from "~/hooks/use-load";
import { holdInvite } from "~/lib/pending-invite";
import { SiteHeader } from "~/components/layout/site-header";

// The header does not wait on the backend. Only a backend that answers "no
// profile" sends the learner to onboarding; one that cannot be reached is not
// the same thing, so they stay where they are with the header in place, just
// without the stats it could not fetch.
async function loadShell() {
  const profile = await getProfile().catch(() => undefined);
  // Without a profile the server has no stats to show.
  if (profile === null) return { summary: null, needsOnboarding: true };
  return { summary: await getProgressSummary().catch(() => null), needsOnboarding: false };
}

// Everything signed-in pages share: the header, and the rule that someone
// without a profile belongs in onboarding. Focused surfaces that take over the
// whole screen turn the header off and keep the rule.
export function AppShell({ header = true }: { header?: boolean }) {
  const router = useRouter();
  const shell = useLoad(loadShell);
  const needsOnboarding = shell.status === "ready" && shell.data.needsOnboarding;

  useEffect(() => {
    if (!needsOnboarding) return;
    // Someone who came by an invite link is brought back to it after onboarding.
    const invite = window.location.pathname.match(/^\/league\/([^/]+)$/)?.[1];
    if (invite) holdInvite(invite);
    router.replace("/onboarding");
  }, [needsOnboarding, router]);

  if (!header || shell.status !== "ready" || shell.data.needsOnboarding) return null;

  return <SiteHeader summary={shell.data.summary} />;
}
