"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "~/components/ui/button";
import { useLoad } from "~/hooks/use-load";
import { getProfile } from "../api/profile-api";
import { PageLoader } from "~/components/ui/spinner";

// The app's front door: a learner with no profile goes to onboarding, anyone
// else goes home. If the backend can't be asked, say so instead of guessing.
export function EntryRedirect() {
  const router = useRouter();
  const profile = useLoad(getProfile);

  useEffect(() => {
    if (profile.status === "ready") router.replace(profile.data ? "/home" : "/onboarding");
  }, [profile, router]);

  if (profile.status !== "error") return <PageLoader />;

  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="grid justify-items-center gap-3">
        <h1 className="m-0 text-2xl font-semibold text-neutral-800 dark:text-night-ink">We can’t reach DevSpace right now</h1>
        <p className="m-0 text-[15px] text-[#777] dark:text-[#b2b2b6]">Check your connection and try again.</p>
        <Button className="mt-2 min-h-11 px-6" onClick={() => window.location.reload()}>
          Try again
        </Button>
      </div>
    </main>
  );
}
