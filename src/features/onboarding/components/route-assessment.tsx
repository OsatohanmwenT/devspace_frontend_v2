"use client";

import { useState } from "react";
import { Button } from "~/components/ui/button";
import { BRANCH_TEST_QUESTIONS } from "../data/assessment-questions";
import { CheckIcon } from "~/components/ui/icons";
import type { BranchId, OptionValue, StageGroup } from "../types";
import { AssessmentResult } from "./assessment-result";
import { StepFrame } from "./step-frame";

type RouteAssessmentProps = {
  group: StageGroup;
  groups: StageGroup[];
  branch: string | null;
  // Called with the first stage of the group the result lands in.
  onUse: (startValue: OptionValue) => void;
  onExit: () => void;
};

const TEXT_BUTTON =
  "focus-ring rounded text-sm font-medium text-blue-600 underline underline-offset-4 hover:opacity-80 dark:text-blue-400";

// A short quiz that places the learner in the route. Unmounting resets it, so
// leaving and re-entering always starts clean.
export function RouteAssessment({ group, groups, branch, onUse, onExit }: RouteAssessmentProps) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [result, setResult] = useState<{ score: number; group: StageGroup } | null>(null);
  const questions = BRANCH_TEST_QUESTIONS[branch as BranchId] ?? BRANCH_TEST_QUESTIONS.web;
  const question = questions[questionIndex];
  const isLastQuestion = questionIndex === questions.length - 1;
  function answer(optionIndex: number) {
    setAnswers((current) => {
      const next = [...current];
      next[questionIndex] = optionIndex;
      return next;
    });
  }

  // Moves the starting point a phase up for a perfect score and a phase back
  // when more than one answer missed.
  function finish() {
    const score = questions.reduce(
      (total, item, index) => total + Number(answers[index] === item.answer),
      0,
    );
    const currentIndex = Math.max(0, groups.findIndex((item) => item.id === group.id));
    const resultIndex =
      score === questions.length
        ? Math.min(currentIndex + 1, groups.length - 1)
        : score < questions.length - 1
          ? Math.max(currentIndex - 1, 0)
          : currentIndex;
    setResult({ score, group: groups[resultIndex] });
  }

  function retry() {
    setResult(null);
    setAnswers([]);
    setQuestionIndex(0);
  }

  if (result) {
    return (
      <section className="grid w-full max-w-[520px] gap-5 text-center">
        <h1 className="font-display text-2xl font-medium">You’re ready for</h1>
        <AssessmentResult
          score={result.score}
          total={questions.length}
          group={result.group}
          onUse={() => onUse(result.group.stages[0].value)}
          onRetry={retry}
        />
      </section>
    );
  }

  return (
    <section className="grid w-full max-w-[560px] gap-5" aria-labelledby="route-test-title">
      <div aria-live="polite" aria-atomic="true">
        <p className="mb-3 text-sm font-medium text-blue-600 dark:text-blue-400">
          Knowledge check · {questionIndex + 1} of {questions.length}
        </p>
        <h1 id="route-test-title" className="font-display text-[clamp(22px,3vw,28px)] leading-tight font-medium text-balance">
          {question.prompt}
        </h1>
      </div>
      <StepFrame stepKey={String(questionIndex)} className="w-full">
        <div role="group" aria-labelledby="route-test-title" className="grid gap-2.5">
          {[...question.options, "I’m not sure"].map((option, index) => {
            const selected = answers[questionIndex] === index;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => answer(index)}
                className={`focus-ring flex min-h-[54px] items-center gap-3 rounded-xl border px-4 py-3 text-left text-[15px] font-medium transition-colors hover:border-[#6699ec] ${selected
                  ? "border-[#6699ec] bg-[#e4eaf4] dark:bg-[#253454]"
                  : "border-[#e1e1e1] bg-[#f5f5f5] dark:border-night-line dark:bg-[#29292c]"}`}
              >
                <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-lg text-sm ${selected ? "bg-brand text-white" : "bg-white text-neutral-600 dark:bg-[#404045] dark:text-night-ink"}`}>
                  {selected ? <CheckIcon className="size-4" /> : index === question.options.length ? "?" : String.fromCharCode(65 + index)}
                </span>
                {option}
              </button>
            );
          })}
        </div>
      </StepFrame>
      <Button
        className="min-h-[52px] text-[15px]"
        disabled={answers[questionIndex] === undefined}
        onClick={isLastQuestion ? finish : () => setQuestionIndex(questionIndex + 1)}
      >
        {isLastQuestion ? "See my result" : "Next question"}
      </Button>
      <button type="button" className={TEXT_BUTTON + " min-h-11"} onClick={onExit}>
        Pick my starting point instead
      </button>
    </section>
  );
}
