"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession } from "~/providers/session-provider";
import { AuthShell } from "./auth-shell";
import { CheckEmail } from "./check-email";
import { EmailForm } from "./email-form";
import { SocialButtons } from "./social-buttons";

type Mode = "sign-up" | "sign-in";

const COPY = {
  "sign-up": {
    title: "Create your account",
    intro: (
      <>
        Something to learn, build, or figure out?
        <br />
        Let’s get started.
      </>
    ),
    switchPrompt: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/sign-in",
  },
  "sign-in": {
    title: "Welcome back",
    intro: "Pick up where you left off.",
    switchPrompt: "New to Devspace?",
    switchLabel: "Create an account",
    switchHref: "/sign-up",
  },
} satisfies Record<Mode, object>;

const LINK =
  "focus-ring rounded font-semibold underline underline-offset-2 hover:opacity-80";

// Sign up and sign in are one screen with different words: an email, other
// providers underneath, then a "check your email" step once the address is in.
export function AuthView({ mode }: { mode: Mode }) {
  const router = useRouter();
  const session = useSession();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const copy = COPY[mode];

  // Someone already signed in has no use for these pages.
  useEffect(() => {
    if (session.state.status === "authenticated") router.replace("/");
  }, [session.state.status, router]);

  if (sentTo) {
    return (
      <AuthShell
        title="Check your email"
        intro={
          <>
            We sent a link to{" "}
            <strong className="font-semibold text-neutral-800 dark:text-night-ink">
              {sentTo}
            </strong>
            . Open it on this device to continue.
          </>
        }
      >
        <CheckEmail email={sentTo} onChangeEmail={() => setSentTo(null)} />
      </AuthShell>
    );
  }

  return (
    <AuthShell title={copy.title} intro={copy.intro}>
      <div className="grid gap-8">
        <EmailForm onSent={setSentTo} />
        <SocialButtons />
        <div className="grid gap-4 text-center text-sm text-ink-soft dark:text-night-soft">
          <p className="m-0">
            {copy.switchPrompt}{" "}
            <Link
              href={copy.switchHref}
              className={`${LINK} text-brand dark:text-[#88bdf2]`}
            >
              {copy.switchLabel}
            </Link>
          </p>
          {mode === "sign-up" && (
            <p className="m-0 text-xs">
              By continuing you agree to the Devspace{" "}
              <Link href="/terms" className={LINK}>
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className={LINK}>
                Privacy Policy
              </Link>
              .
            </p>
          )}
        </div>
      </div>
    </AuthShell>
  );
}
