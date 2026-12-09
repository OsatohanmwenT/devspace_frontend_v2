"use client";

import { useState } from "react";
import type { Concept, LessonReward } from "~/types/lesson";
import type { FlowStep } from "../lib/lesson-flow";
import { isQuestionComplete, type Answer } from "../lib/question-state";

// How many right first tries in a row start to feel like a streak.
export const STREAK_THRESHOLD = 3;

type StepState = {
  answer?: Answer;
  // The server said the answer is right. A wrong answer is never "checked":
  // the server does not reveal the right one, so the learner tries again.
  checked?: boolean;
  // Sent, and the server hasn't graded it yet (a formula, or work a person reviews).
  pending?: boolean;
  attempts?: number;
  code?: string;
  completed?: boolean;
};

// Where the learner is on screen. Progress that counts lives on the server; this
// is only the current view of it, so nothing is saved in the browser.
type Session = { stepIndex: number; steps: Record<string, StepState>; streak: number; startedAt: number; assisted?: boolean; finished?: { reward: LessonReward; seconds: number } };

export type CheckOutcome = "correct" | "retry" | "pending";

export function useLessonSession(flow: FlowStep[], startIndex: number) {
  const [session, setSession] = useState<Session>(() => ({ stepIndex: startIndex, steps: {}, streak: 0, startedAt: Date.now() }));
  const step = flow[session.stepIndex];
  const state: StepState = (step && session.steps[step.id]) || {};

  const patchStep = (patch: StepState, replace = false) =>
    setSession((current) => ({
      ...current,
      steps: { ...current.steps, [step.id]: replace ? patch : { ...current.steps[step.id], ...patch } },
    }));

  const move = (by: number) => setSession((current) => ({ ...current, stepIndex: Math.min(Math.max(current.stepIndex + by, 0), flow.length - 1) }));

  const isQuestion = step?.kind === "activity" && step.type === "question";
  const attempts = state.attempts ?? 0;
  const checked = state.checked ?? false;

  // Records the server's verdict on the answer and says how it went, so the
  // screen can react. A wrong choice clears the pick for another go; bigger
  // answers (a sort, an order, picks in a table) stay, so only what is off
  // needs changing.
  const recordVerdict = (correct: boolean | null): CheckOutcome => {
    if (correct === null) {
      patchStep({ pending: true });
      return "pending";
    }
    const nextAttempts = attempts + 1;
    if (!correct) {
      const kept = isQuestion && step.question.type !== "multiple-choice" ? state.answer : undefined;
      patchStep({ answer: kept, checked: false, attempts: nextAttempts }, true);
      setSession((current) => ({ ...current, streak: 0 }));
      return "retry";
    }

    // Only a clean first-try answer extends the in-a-row counter.
    patchStep({ checked: true, pending: false, attempts: nextAttempts });
    setSession((current) => ({ ...current, streak: nextAttempts === 1 ? current.streak + 1 : 0 }));
    return "correct";
  };

  // Real tallies for the break-screen recap: never invented copy. Scoped to
  // one concept for a mid-lesson hand-off, to the whole flow for the finish.
  const recap = (concept?: Concept) => {
    const questions = flow.filter((flowStep) => flowStep.kind === "activity" && flowStep.type === "question" && (!concept || flowStep.concept === concept));
    // Right on the first try, which is the honest measure now that every
    // question ends up right.
    const correct = questions.filter((flowStep) => session.steps[flowStep.id]?.attempts === 1).length;
    return { correct, total: questions.length };
  };

  return {
    step,
    stepIndex: session.stepIndex,
    streak: session.streak,
    isLastStep: session.stepIndex === flow.length - 1,
    finished: session.finished,
    // Asking Devy before a first attempt forfeits the lesson's reward.
    assisted: Boolean(session.assisted),
    markAssisted: () => setSession((current) => ({ ...current, assisted: true })),
    finish: (reward: LessonReward) =>
      setSession((current) => ({ ...current, finished: { reward, seconds: Math.max(1, Math.round((Date.now() - current.startedAt) / 1000)) } })),
    next: () => move(1),
    previous: () => move(-1),
    question: {
      answer: state.answer,
      checked,
      pending: Boolean(state.pending),
      retrying: attempts > 0 && !checked,
      attempts,
      canCheck: isQuestion && isQuestionComplete(step.question, state.answer),
      setAnswer: (answer: Answer) => patchStep({ answer, checked: false, pending: false }),
      recordVerdict,
    },
    editor: {
      code: state.code,
      completed: Boolean(state.completed),
      update: (code: string) => patchStep({ code, completed: false }),
      complete: () => patchStep({ completed: true }),
    },
    recap,
  };
}
