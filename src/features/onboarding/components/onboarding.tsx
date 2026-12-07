"use client";

import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent } from "react";
import { saveProfile } from "~/features/profile";
import { takeInvite } from "~/lib/pending-invite";
import { usePageTransition } from "~/providers/page-transition-provider";
import { useSession } from "~/providers/session-provider";
import { useToast } from "~/providers/toast-provider";
import type { Profile } from "~/types/profile";
import { clearDraft, readDraft, writeDraft } from "../lib/draft";
import { OnboardingFlow } from "./onboarding-flow";

// Runs the flow anonymously. A finished profile needs a signed-in learner, so
// an anonymous one is kept as a draft while they sign in, then saved when they
// come back. After saving, the learner goes to the first-lesson welcome, or
// back to the league invite that brought them here.
export default function Onboarding() {
  const router = useRouter();
  const startTransition = usePageTransition();
  const toast = useToast();
  const session = useSession();

  async function save(profile: Profile) {
    try {
      await saveProfile(profile);
      clearDraft();
      const invite = takeInvite();
      // The invite page was already open before the profile existed, and Next
      // keeps a visited page's state, so it is loaded afresh to see the profile.
      if (invite) return startTransition(() => window.location.replace(`/league/${encodeURIComponent(invite)}`));
      startTransition(() => router.replace("/welcome"));
    } catch {
      toast("Couldn’t save your answers.", { label: "Retry", onClick: () => void save(profile) });
    }
  }

  function complete(profile: Profile) {
    if (session.state.status === "authenticated") return void save(profile);

    writeDraft(profile);
    if (session.state.status === "anonymous") return session.signIn("/onboarding");

    toast("Sign-in isn’t available right now. Your answers are kept on this device.");
    session.retry();
  }

  const resume = useEffectEvent(() => {
    const draft = readDraft();
    if (draft) void save(draft);
  });

  useEffect(() => {
    if (session.state.status === "authenticated") resume();
  }, [session.state.status]);

  return <OnboardingFlow onComplete={complete} />;
}
