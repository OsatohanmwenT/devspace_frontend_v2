"use client";

import { useRef } from "react";
import { Button } from "~/components/ui/button";
import { useBuildIn } from "../hooks/use-build-in";
import { useCountUp } from "~/hooks/use-count-up";
import type { StageGroup } from "../types";

type AssessmentResultProps = {
  score: number;
  total: number;
  group: StageGroup;
  onUse: () => void;
  onRetry: () => void;
};

// A result card: it materialises in place rather than rising in, so it reads
// as "here's what you got" settling into view, not arriving from off-page.
export function AssessmentResult({ score, total, group, onUse, onRetry }: AssessmentResultProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const shownScore = useCountUp(score);
  useBuildIn(rootRef, group.id, { mode: "scale" });

  return (
    <div
      ref={rootRef}
      className="grid w-full max-w-130 justify-items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-6 text-center dark:border-neutral-700 dark:bg-neutral-900"
    >
      <strong data-build data-build-order="0" className="text-2xl font-medium text-blue-600 dark:text-blue-400">
        {group.stages[0].label}
      </strong>
      <p data-build data-build-order="1" className="text-muted m-0 text-sm">
        You answered {shownScore} of {total} questions correctly.
      </p>
      <span data-build data-build-order="2" className="w-full">
        <Button className="min-h-13 w-full text-[15px]" onClick={onUse}>
          Continue
        </Button>
      </span>
      <button
        data-build
        data-build-order="3"
        type="button"
        className="focus-ring rounded text-sm font-medium text-blue-600 underline underline-offset-4 hover:opacity-80 dark:text-blue-400"
        onClick={onRetry}
      >
        Try again
      </button>
    </div>
  );
}
