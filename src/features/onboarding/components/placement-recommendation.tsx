"use client";

import { useRef } from "react";
import { DevyLottie } from "~/components/devy";
import { Button } from "~/components/ui/button";
import { ChecklistIcon } from "~/components/ui/icons";
import { BRANCH_TEST_QUESTIONS } from "../data/assessment-questions";
import { useBuildIn } from "../hooks/use-build-in";
import type { BranchId, Option } from "../types";

type PlacementRecommendationProps = {
  branch: string | null;
  placement: Option;
  explanation: { rungSummary: string; tail: string } | null;
  onStartLearning: () => void;
  onReviewRoute: () => void;
  onTestLevel: () => void;
};

const TEXT_BUTTON =
  "focus-ring rounded text-sm font-medium text-blue-600 underline underline-offset-4 hover:opacity-80 dark:text-blue-400";
export function PlacementRecommendation({
  branch,
  placement,
  explanation,
  onStartLearning,
  onReviewRoute,
  onTestLevel,
}: PlacementRecommendationProps) {
  const questions = BRANCH_TEST_QUESTIONS[branch as BranchId] ?? BRANCH_TEST_QUESTIONS.web;
  const rootRef = useRef<HTMLDivElement>(null);
  useBuildIn(rootRef, String(placement.value));

  return (
    <div ref={rootRef} className="grid w-full max-w-[420px] justify-items-center gap-2.5 text-center">
      <span data-build data-build-order="0">
        <DevyLottie clip="wave" ariaLabel="Devy" className="mb-1 h-24 w-24" />
      </span>
      <p
        data-build
        data-build-order="1"
        className="m-0 text-sm font-medium text-blue-600 dark:text-blue-400"
      >
        I’d suggest starting here
      </p>
      <h1
        data-build
        data-build-order="2"
        className="m-0 max-w-[22ch] font-display text-[clamp(24px,3vw,30px)] leading-tight font-medium"
      >
        {placement.label}
      </h1>
      <p data-build data-build-order="3" className="text-muted m-0 max-w-[40ch] text-sm leading-normal">
        {explanation
          ? `${explanation.rungSummary}, ${explanation.tail}`
          : "Based on your experience, this is the best place to begin."}
      </p>
      <div className="mt-3 grid w-full gap-4">
        <Button className="min-h-[52px] text-[15px] font-semibold" onClick={onStartLearning}>
          Start here
        </Button>
        <Button variant="neutral" className="flex min-h-[56px] items-center gap-3 text-left text-[15px]" onClick={onTestLevel}>
          <ChecklistIcon className="size-5 shrink-0 text-blue-600 dark:text-blue-400" />
          <span className="flex-1">Test my knowledge</span>
          <span className="text-muted text-xs">{questions.length} questions</span>
        </Button>
      </div>
      <button type="button" className={TEXT_BUTTON + " min-h-11"} onClick={onReviewRoute}>Choose another starting point</button>
    </div>
  );
}
