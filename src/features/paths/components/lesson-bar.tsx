"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "~/components/ui/button";
import type { DerivedLesson } from "../api/paths-api";

type BarState = "open" | "done";

const LABELS: Record<BarState, string> = { open: "Current lesson", done: "Completed" };

const LABEL_COLORS: Record<BarState, string> = {
  open: "text-[#2563eb] dark:text-[#88bdf2]",
  done: "text-[#065f6b] dark:text-[#04adc0]",
};

const SURFACES: Record<BarState, string> = {
  open: "border-[#6f8cf0]/35 bg-white shadow-[0_30px_70px_-14px_rgb(111_140_240/0.3),0_70px_150px_-10px_rgb(111_140_240/0.2)] dark:bg-night-card",
  done: "border-[rgb(4_173_192/0.5)] bg-white shadow-[0_0_22px_-4px_rgb(4_173_192/0.35)] dark:bg-night-card",
};

type LessonBarProps = {
  lesson: DerivedLesson;
  started: boolean;
  flying: boolean;
  // False while the lesson's own tile is off screen: the bar only speaks for a tile you can see.
  visible: boolean;
  onStart: () => void;
  onListen?: () => void;
};

export function LessonBar({ lesson, started, flying, visible, onStart, onListen }: LessonBarProps) {
  const reducedMotion = useReducedMotion();
  const state: BarState = lesson.derivedState === "completed" ? "done" : "open";

  return (
    <motion.aside
      aria-label="Selected lesson"
      data-lesson-bar
      aria-hidden={!visible}
      inert={!visible}
      initial={false}
      animate={reducedMotion ? { opacity: visible ? 1 : 0 } : { opacity: visible ? 1 : 0, y: visible ? 0 : 28 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`sticky bottom-[18px] z-5 isolate flex min-h-[124px] items-center justify-between gap-[18px] overflow-hidden rounded-[28px] border-[1.5px] px-7 py-8 max-tab:mx-0 max-tab:min-h-0 max-tab:gap-3 max-tab:rounded-2xl max-tab:p-3 max-tab:pl-4 max-tab:shadow-[0_18px_40px_-20px_rgba(0,0,0,.7)] ${SURFACES[state]}`}
    >
      <div className="relative z-1 min-w-0 max-tab:flex-1">
        <span className={`text-[10px] font-bold tracking-[.08em] uppercase ${LABEL_COLORS[state]}`}>{lesson.derivedState === "available" ? "Available" : LABELS[state]}</span>
        <h2 className={`mt-[5px] truncate text-lg font-medium text-neutral-800 max-tab:mt-0.5 max-tab:text-[15px] dark:text-night-ink`}>
          {lesson.title}
        </h2>
      </div>

      <div className="relative z-1 flex flex-none items-center gap-3.5 max-tab:gap-2">
        <Button className="min-h-11 px-7 whitespace-nowrap max-tab:px-5" disabled={flying} onClick={onStart}>
          {state === "done" ? "Review lesson" : started ? (
            "Continue"
          ) : (
            <>
              <span className="max-tab:hidden">Start lesson</span>
              <span className="hidden max-tab:inline">Start</span>
            </>
          )}
        </Button>
      {onListen && (
        <button
          type="button"
          onClick={onListen}
          aria-label={`Listen to ${lesson.title}`}
          className="focus-ring grid size-11 flex-none place-items-center rounded-full border border-[#d4d4d4] text-ink-soft transition-colors hover:border-[#6699ec] hover:text-ink dark:border-night-line dark:text-night-soft dark:hover:text-night-ink"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 1-2Zm16 0h-2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-1-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      </div>
    </motion.aside>
  );
}
