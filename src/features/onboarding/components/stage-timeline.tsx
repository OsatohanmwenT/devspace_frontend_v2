"use client";

import { motion } from "motion/react";
import { Fragment, useState } from "react";
import { usePrefersReducedMotion } from "~/hooks/use-prefers-reduced-motion";
import { BRAND_ICON_NAMES, ICON_PATHS } from "../data/icon-paths";
import { BUILD_IN } from "../lib/motion-presets";
import { getStageIcons } from "../lib/stage-icon";
import type { Option, OptionValue } from "../types";

// How far apart the stops arrive, so the route reads first to last.
const STOP_GAP = 0.09;

type StageTimelineProps = {
  stages: Option[];
  label: string;
  selected?: OptionValue;
  recommended?: OptionValue;
  onSelect?: (value: OptionValue) => void;
};

export function StageTimeline({ stages, label, selected, recommended, onSelect }: StageTimelineProps) {
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const icons = getStageIcons(stages);
  const last = stages.length - 1;

  return (
    <ol aria-label={label} className="m-0 w-full max-w-[460px] list-none p-0 text-left">
      {stages.map((stage, index) => {
        if (!onSelect && last >= 5 && !expanded && index >= 3 && index < last) return null;

        const checked = selected === stage.value;
        const icon = icons[index];
        const brand = BRAND_ICON_NAMES.has(icon);
        const delay = Math.min(index, 4) * STOP_GAP;
        return (
          <Fragment key={stage.value}>
            <motion.li
              value={index + 1}
              initial={reducedMotion ? false : { opacity: 0, y: BUILD_IN.cascade.y }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay, duration: BUILD_IN.cascade.duration, ease: BUILD_IN.cascade.ease }}
              className="relative flex min-h-16 items-center gap-4 py-2 last:after:hidden after:absolute after:top-[calc(50%+20px)] after:left-5 after:h-[calc(100%-40px)] after:border-l after:border-neutral-300 dark:after:border-neutral-700"
            >
              <motion.span
                initial={reducedMotion ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay, type: "spring", stiffness: 420, damping: 18 }}
                aria-hidden="true"
                className={`grid size-10 shrink-0 place-items-center rounded-full ${(onSelect ? checked : index === 0) ? "bg-[#4169e1] text-white ring-4 ring-blue-500/10" : !onSelect && index === last ? "bg-blue-100 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300" : "bg-neutral-100 text-neutral-600 dark:bg-[#262629] dark:text-neutral-300"}`}
              >
                <svg className="size-5" viewBox="0 0 24 24" fill={brand ? "currentColor" : "none"} stroke={brand ? "none" : "currentColor"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  {ICON_PATHS[icon]}
                </svg>
              </motion.span>
              {onSelect ? (
                <label className="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center justify-between gap-3 pr-2 before:absolute before:inset-0 before:rounded-xl hover:before:bg-blue-500/5">
                  <span className="min-w-0 text-[15px] font-medium">
                    {stage.label}
                    {recommended === stage.value && <span className="block text-xs text-blue-600 dark:text-blue-400">Recommended</span>}
                  </span>
                  <input type="radio" name="starting-point" className="size-5 shrink-0 accent-[#4169e1]" checked={checked} onChange={() => onSelect(stage.value)} />
                </label>
              ) : (
                <>
                  <span className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-neutral-800 dark:text-night-ink">{stage.label}</span>
                  <span className="text-muted text-xs tabular-nums"><span className="sr-only">Step </span>{String(index + 1).padStart(2, "0")}</span>
                </>
              )}
            </motion.li>
            {!onSelect && index === 2 && last >= 5 && (
              <li className="relative flex h-12 items-center pl-14 before:absolute before:inset-y-0 before:left-5 before:border-l before:border-dashed before:border-blue-400">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpanded(!expanded)}
                  className="focus-ring flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-blue-700 hover:underline dark:text-blue-400"
                >
                  {expanded ? "Show fewer steps" : `Show ${stages.length - 4} more steps`}
                  <svg aria-hidden="true" className={`size-4 ${expanded ? "rotate-180" : ""}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m4 6 4 4 4-4" /></svg>
                </button>
              </li>
            )}
          </Fragment>
        );
      })}
    </ol>
  );
}
