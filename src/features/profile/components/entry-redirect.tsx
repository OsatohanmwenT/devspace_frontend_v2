"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getProfile } from "../api/profile-api";

// Sits on the landing page: a returning learner (one with a profile) goes
// straight home, a new visitor stays and reads the page.
export function EntryRedirect() {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    getProfile().then((profile) => {
      if (!cancelled && profile) router.replace("/home");
    });
    return () => {
      cancelled = true;
    };
  }, [router]);

  return null;
}
