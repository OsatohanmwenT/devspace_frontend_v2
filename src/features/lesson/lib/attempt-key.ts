// The idempotency key for an answer. The same answer keeps its key, so a retry
// after an uncertain network failure is never graded twice; a changed answer
// gets a new one.
export type AttemptKey = { signature: string; key: string };

export function nextAttemptKey(previous: AttemptKey | null, selected: string[]): AttemptKey {
  const signature = [...selected].sort().join("\n");
  return previous?.signature === signature ? previous : { signature, key: crypto.randomUUID() };
}
