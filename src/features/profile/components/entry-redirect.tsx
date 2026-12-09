"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSession } from "~/providers/session-provider";
import { getProfile } from "../api/profile-api";

// Sits on the landing page: a signed-in learner goes on to home, or to
// onboarding if they haven't done it. Visitors stay and read the page, and so
// does everyone when the backend can't be asked.
export function EntryRedirect() {
  const router = useRouter();
  const { status } = useSession().state;

  useEffect(() => {
    if (status !== "authenticated") return;
    let cancelled = false;
    getProfile()
      .then((profile) => {
        if (!cancelled) router.replace(profile ? "/home" : "/onboarding");
      })
      .catch(() => {}); // a failed lookup must not take the landing page down
    return () => {
      cancelled = true;
    };
  }, [status, router]);

  return null;
}
