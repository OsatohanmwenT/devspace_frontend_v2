import type { Progress, Step } from "../backend-types";

// Where to resume. `next_step` counts required steps only, so find that
// required step among all steps. A finished or out-of-range lesson starts over.
export function startIndex(steps: Step[], progress: Progress): number {
  if (progress.completed_at) return 0;

  let required = 0;
  const index = steps.findIndex((step) => step.required && required++ === progress.next_step);
  return Math.max(index, 0);
}
