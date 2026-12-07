// A private league invite opened before onboarding. The backend only lets a
// learner with a profile join, so the code waits here, for this tab only,
// through onboarding and sign-in, and is used once.
const KEY = "devspace-pending-invite";

export const holdInvite = (code: string) => sessionStorage.setItem(KEY, code);

export function takeInvite(): string | null {
  const code = sessionStorage.getItem(KEY);
  sessionStorage.removeItem(KEY);
  return code;
}
