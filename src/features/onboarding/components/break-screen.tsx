"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { DevyLottie } from "~/components/devy";
import { SWAP, WORD } from "../lib/motion-presets";
import { WordReveal } from "./word-reveal";

type BreakScreenProps = {
  message: string;
  insight?: string;
  // Replaces Devy with something concrete, like the branch's orbiting cards.
  snippet?: ReactNode;
};

// When the bubble starts to arrive, and when its first word does.
const BUBBLE_AT = 0.16;
const WORDS_AT = 0.3;

// A short pause after a question: Devy answers what the learner just said in
// one bubble, a line and a follow-up. It arrives calmly and in one piece (Devy
// rises, the bubble opens from his side, the words follow) so the line can be
// read at once instead of waited for. Mount it fresh (via `key`) for each break.
export function BreakScreen({ message, insight, snippet }: BreakScreenProps) {
  // The follow-up comes in once the line above it has finished arriving.
  const insightAt = WORDS_AT + message.split(" ").length * WORD.stagger + 0.12;

  return (
    <div className="grid w-full max-w-[560px] justify-items-center gap-5">
      <div className="flex w-full items-start justify-center gap-4 max-[480px]:gap-2.5">
        {!snippet && (
          <motion.div
            className="flex-none"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: SWAP.ease }}
          >
            <DevyLottie clip="listening" className="size-36 max-[480px]:size-28" />
          </motion.div>
        )}
        <motion.div
          // Level with his head, and opening out from the corner nearest him.
          className={`relative grid max-w-[320px] gap-1 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-left shadow-[0_4px_14px_rgba(20,20,20,0.06)] dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-none ${
            snippet ? "origin-center" : "mt-5 origin-left"
          }`}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: SWAP.ease, delay: snippet ? 0 : BUBBLE_AT }}
          role="status"
        >
          {!snippet && (
            // The bubble's tail, pointing back at Devy.
            <span
              aria-hidden="true"
              className="absolute top-5 -left-[7px] size-3 rotate-45 border-b border-l border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900"
            />
          )}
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
      {snippet && <div className="w-full">{snippet}</div>}
    </div>
  );
}
