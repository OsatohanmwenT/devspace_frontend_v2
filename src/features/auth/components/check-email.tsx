"use client";

import { Button } from "~/components/ui/button";
import { useToast } from "~/providers/toast-provider";
import { requestEmailSignIn } from "../api/auth-api";

// After "Continue": the ways out if the email is not there.
export function CheckEmail({
  email,
  onChangeEmail,
}: {
  email: string;
  onChangeEmail: () => void;
}) {
  const toast = useToast();

  return (
    <div className="grid gap-5">
      <Button
        variant="neutral"
        className="min-h-12 w-full text-base font-semibold"
        onClick={async () => {
          await requestEmailSignIn(email);
          toast("Email sent again");
        }}
      >
        Resend email
      </Button>
      <button
        type="button"
        className="focus-ring justify-self-center rounded text-sm font-semibold text-brand underline underline-offset-4 hover:opacity-80 dark:text-[#88bdf2]"
        onClick={onChangeEmail}
      >
        Use a different email
      </button>
    </div>
  );
}
