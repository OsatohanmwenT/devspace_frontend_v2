"use client";

import { Button } from "~/components/ui/button";
import { useSession } from "~/providers/session-provider";
import { useToast } from "~/providers/toast-provider";
import { SettingsSection } from "./settings-section";

export function AccountActionsSection() {
  const { state, signIn, signOut } = useSession();
  const toast = useToast();

  return (
    <SettingsSection id="actions" title="Account actions">
      <div className="flex items-center gap-4 max-[480px]:flex-col max-[480px]:items-start">
        {state.status === "authenticated" && (
          <Button variant="neutral" className="min-h-10 text-sm" onClick={signOut}>
            Sign out
          </Button>
        )}
        {state.status === "anonymous" && (
          <Button className="min-h-10 text-sm" onClick={() => signIn()}>
            Sign in
          </Button>
        )}
        <button
          type="button"
          className="focus-ring rounded-md text-sm font-medium text-[#e5636b] hover:underline"
          onClick={() => toast("Deleting your account needs confirmation by email")}
        >
          Delete account
        </button>
      </div>
    </SettingsSection>
  );
}
