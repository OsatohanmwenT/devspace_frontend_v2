"use client";

import { useId, useState } from "react";
import { Button } from "~/components/ui/button";
import { requestEmailSignIn } from "../api/auth-api";

const VALID_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The address to send a sign-in link to. It checks the address before asking,
// and says what is wrong right under the field.
export function EmailForm({ onSent }: { onSent: (email: string) => void }) {
  const fieldId = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const address = email.trim();
    if (!VALID_EMAIL.test(address))
      return setError("Enter a valid email address.");
    setError(null);
    setPending(true);
    try {
      await requestEmailSignIn(address);
      onSent(address);
    } catch {
      setError("Couldn’t send the email. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={submit} noValidate>
      <div className="grid gap-2">
        <label
          htmlFor={fieldId}
          className="text-sm font-semibold text-[#10004a] dark:text-night-ink"
        >
          Email address
        </label>
        <input
          id={fieldId}
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className="h-12 w-full rounded-xl border border-[#10004a]/70 bg-white px-4 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none aria-invalid:border-red-500 aria-invalid:ring-red-500/25 dark:border-white/25 dark:bg-night-card dark:text-night-ink dark:placeholder:text-night-soft"
        />
        {error && (
          <p
            id={`${fieldId}-error`}
            role="alert"
            className="m-0 text-[13px] text-red-700 dark:text-red-400"
          >
            {error}
          </p>
        )}
      </div>
      <Button
        type="submit"
        className="min-h-12 w-full text-base font-semibold"
        disabled={pending}
      >
        {pending ? "Sending…" : "Continue"}
      </Button>
    </form>
  );
}
