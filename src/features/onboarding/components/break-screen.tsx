"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { DevyLottie } from "~/components/devy";
import { usePrefersReducedMotion } from "~/hooks/use-prefers-reduced-motion";
import { SWAP, WORD } from "../lib/motion-presets";
import { WordReveal } from "./word-reveal";

type BreakScreenProps = {
  message: string;
  insight?: string;
  // Replaces Devy with something concrete, like the branch's orbiting cards.
  snippet?: ReactNode;
};

// When the two thought dots, the bubble and its first word arrive, in that order.
const SMALL_DOT_AT = 0.12;
const BIG_DOT_AT = 0.2;
const BUBBLE_AT = 0.28;
const WORDS_AT = 0.42;

const BUBBLE_SURFACE = "border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900";

// One dot of the thought trail: it pops in, then drifts a touch, like a thought
// hanging in the air.
function ThoughtDot({ className, delay, reducedMotion }: { className: string; delay: number; reducedMotion: boolean }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`absolute rounded-full ${BUBBLE_SURFACE} ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -2.5, 0] }}
      transition={{
        opacity: { delay, duration: 0.15 },
        scale: { delay, type: "spring", stiffness: 520, damping: 16 },
        y: { delay: delay + 0.6, duration: 3.2, repeat: Infinity, ease: "easeInOut" },
      }}
    />
  );
}

// A short pause after a question: Devy thinks his answer to what the learner
// just said. His glow comes up as he rises, a trail of two dots pops out
// towards the bubble, the bubble blooms from the trail's end and the words
// follow, so the line can be read at once instead of waited for. Mount it
// fresh (via `key`) for each break.
export function BreakScreen({ message, insight, snippet }: BreakScreenProps) {
  const reducedMotion = usePrefersReducedMotion();
  // The follow-up comes in once the line above it has finished arriving.
  const insightAt = WORDS_AT + message.split(" ").length * WORD.stagger + 0.12;

  return (
    <div className="grid w-full max-w-[560px] justify-items-center gap-5">
      <div className="flex w-full items-start justify-center gap-10 max-[480px]:gap-8">
        {!snippet && (
          <motion.div
            // A soft glow behind him, so he sits in the scene rather than on it.
            className="relative isolate flex-none before:absolute before:-inset-x-[21%] before:-inset-y-[14%] before:-z-1 before:bg-[radial-gradient(ellipse,rgba(65,105,225,.22),transparent_66%)]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: SWAP.ease }}
          >
            <DevyLottie clip="listening" className="size-36 max-[480px]:size-28" />
          </motion.div>
        )}
        <div className={`relative min-w-0 max-w-[320px] ${snippet ? "" : "mt-5"}`}>
          {!snippet && (
            // The thought trail, climbing from Devy to the bubble.
            <>
              <ThoughtDot className="bottom-8 -left-6 size-4" delay={BIG_DOT_AT} reducedMotion={reducedMotion} />
              <ThoughtDot className="bottom-5 -left-9 size-2.5" delay={SMALL_DOT_AT} reducedMotion={reducedMotion} />
            </>
          )}
          <motion.div
            // Blooming out from the corner nearest his thought.
            className={`relative grid gap-1 rounded-[25px_27px_26px_21px] px-[22px] py-4 text-left shadow-[0_8px_24px_rgba(20,20,20,0.08)] dark:shadow-none ${BUBBLE_SURFACE} ${
              snippet ? "origin-center" : "origin-bottom-left"
            }`}
            initial={{ opacity: 0, scale: snippet ? 0.92 : 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              opacity: { duration: 0.2, delay: snippet ? 0 : BUBBLE_AT },
              scale: snippet ? { duration: 0.3, ease: SWAP.ease } : { type: "spring", stiffness: 340, damping: 20, delay: BUBBLE_AT },
            }}
            role="status"
          >
            <p className="m-0 text-[17px] leading-[1.4] font-semibold text-neutral-800 dark:text-night-ink">
              <WordReveal text={message} delay={snippet ? 0.1 : WORDS_AT} />
            </p>
            {insight && (
              <motion.p
                className="text-muted m-0 text-sm leading-normal"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: SWAP.ease, delay: snippet ? 0.4 : insightAt }}
              >
                {insight}
              </motion.p>
            )}
          </motion.div>
        </div>
      </div>
      {snippet && <div className="w-full">{snippet}</div>}
    </div>
  );
}
