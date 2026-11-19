"use client";

import { motion } from "motion/react";
import { LESSON_SCENE } from "~/features/lesson";
import type { LaunchPhase } from "../hooks/use-lesson-launch";

const SETTLE = [0.22, 1, 0.36, 1] as const;

// How much of the roadmap each phase lets through: it dims while Devy clears
// his pad, then the scene takes over as he glides in.
const COVER: Partial<Record<LaunchPhase, number>> = { clearing: 0.6 };

const LINES = { waiting: {}, shown: { transition: { staggerChildren: 0.07 } }, cleared: {} };

const LINE = {
  waiting: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.28, ease: SETTLE } },
  cleared: { opacity: 0, y: -8, transition: { duration: 0.18, ease: "easeIn" as const } },
};

// The lesson's intro, played over the roadmap: the lesson's own backdrop fades
// in, Devy glides to the empty spot kept for him here (see DevyFlyer), and the
// lesson's name arrives under him. The lesson then opens on the same backdrop.
export function LaunchScene({ phase, title }: { phase: LaunchPhase; title: string }) {
  const text = phase === "landed" ? "shown" : phase === "leaving" ? "cleared" : "waiting";

  return (
    <motion.section
      aria-label="Preparing your lesson"
      aria-live="polite"
      className={`pointer-events-none fixed inset-0 z-[100] grid place-items-center px-6 py-8 text-neutral-800 max-tab:px-4 dark:text-night-ink ${LESSON_SCENE}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: COVER[phase] ?? 1 }}
      transition={{ duration: phase === "clearing" ? 0.9 : 0.4, ease: "easeOut" }}
    >
      <motion.div
        className="grid w-full max-w-[520px] justify-items-center text-center"
        variants={LINES}
        initial="waiting"
        animate={text}
      >
        <span data-devy-landing aria-hidden="true" className="mb-5 block h-[252px] w-[240px] max-tab:h-[210px] max-tab:w-[200px]" />
        <motion.p variants={LINE} className="m-0 text-[13px] font-semibold tracking-[0.08em] text-ink-soft uppercase dark:text-[#b2b2b6]">
          Preparing your lesson
        </motion.p>
        <motion.h1 variants={LINE} className="mt-3 mb-0 text-[clamp(28px,4vw,38px)] leading-[1.14] font-semibold">
          {title}
        </motion.h1>
      </motion.div>
    </motion.section>
  );
}
