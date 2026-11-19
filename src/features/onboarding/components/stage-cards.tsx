"use client";

import { motion } from "motion/react";
import { assetUrl } from "~/config/assets";
import { BUILD_IN } from "../lib/motion-presets";
import { getStageArt } from "../lib/stage-art";
import type { Option } from "../types";

// One tint per step, kept to the well behind its art so the cards themselves
// stay in the app's own surface colours.
const TINTS = ["bg-green-500/15", "bg-orange-500/15", "bg-blue-500/15", "bg-amber-500/15", "bg-violet-500/15"];

// How far apart the steps arrive, so the route reads first to last.
const STEP_GAP = 0.08;

// The role reveal's route at a glance: every step on screen at once, numbered
// and in order, so "what will I learn?" is answered without stepping through
// anything. A row on wider screens, a list on phones. The steps arrive one
// after the other, first to last.
export function StageCards({ stages, label }: { stages: Option[]; label: string }) {
  return (
    <ol className="m-0 flex w-full list-none justify-center gap-3 p-0 max-[560px]:flex-col max-[560px]:gap-2" aria-label={label}>
      {stages.slice(0, 5).map((stage, index) => (
        <motion.li
          key={stage.value}
          className="relative grid w-[112px] flex-none content-start justify-items-center gap-2 rounded-2xl border border-neutral-200 bg-white p-2.5 text-center max-[560px]:flex max-[560px]:w-full max-[560px]:items-center max-[560px]:gap-3 max-[560px]:text-left dark:border-neutral-800 dark:bg-[#1c1c1f]"
          initial={{ opacity: 0, y: BUILD_IN.cascade.y }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: BUILD_IN.cascade.duration, ease: BUILD_IN.cascade.ease, delay: 0.25 + index * STEP_GAP }}
        >
          <span
            className="absolute top-2 left-2 grid size-5 place-items-center rounded-full bg-neutral-800 text-[11px] font-semibold text-white max-[560px]:static max-[560px]:flex-none dark:bg-night-ink dark:text-neutral-900"
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <span className={`grid h-[76px] w-full place-items-center rounded-xl max-[560px]:size-11 max-[560px]:flex-none ${TINTS[index % TINTS.length]}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- small fixed illustration */}
            <img src={assetUrl(getStageArt(String(stage.value), index))} alt="" className="h-14 object-contain max-[560px]:h-8" />
          </span>
          <span className="line-clamp-3 min-h-[3.75em] text-[13px] leading-tight font-semibold text-neutral-800 max-[560px]:min-h-0 max-[560px]:text-sm dark:text-night-ink">
            <span className="sr-only">Step {index + 1}: </span>
            {stage.label}
          </span>
        </motion.li>
      ))}
    </ol>
  );
}
