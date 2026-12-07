"use client";

import { Button } from "~/components/ui/button";
import { socialSignInUrl, type SocialProvider } from "../api/auth-api";
import { PROVIDER_ICONS } from "./provider-icons";

const PROVIDERS: { id: SocialProvider; label: string }[] = [
  { id: "github", label: "GitHub" },
  { id: "google", label: "Google" },
  { id: "microsoft", label: "Microsoft" },
];

// Other ways in. Each is a full-page trip to the provider and back to the app's entry.
export function SocialButtons() {
  return (
    <div className="grid gap-5">
      <p className="m-0 flex items-center gap-4 text-[13px] text-ink-soft before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line dark:text-night-soft dark:before:bg-night-line dark:after:bg-night-line">
        or continue with
      </p>
      <div className="grid grid-cols-3 gap-3 max-[420px]:grid-cols-1">
        {PROVIDERS.map(({ id, label }) => {
          const Icon = PROVIDER_ICONS[id];
          return (
            <Button
              key={id}
              variant="neutral"
              className="flex min-h-11 items-center justify-center gap-2 text-sm font-semibold"
              onClick={() => window.location.assign(socialSignInUrl(id, "/"))}
            >
              <Icon />
              {label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
