"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { CheckIcon } from "~/components/ui/icons";

type XpPopoverProps = {
  totalXp: number;
  earnedToday: number;
  xpGoal: number;
};

const RING_RADIUS = 34;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
const SETTLE = [0.22, 1, 0.36, 1] as const;

// Today's XP as a ring that fills toward the daily goal while the number
// counts up to it, so opening it shows progress being made rather than a
// static readout. The running total sits underneath.
export function XpPopover({ totalXp, earnedToday, xpGoal }: XpPopoverProps) {
  const reducedMotion = useReducedMotion();
  const countRef = useRef<HTMLElement>(null);
  const share = Math.min(1, earnedToday / Math.max(1, xpGoal));
  const remaining = Math.max(0, xpGoal - earnedToday);
  const reached = remaining === 0;

  useEffect(() => {
    if (reducedMotion) return;
    const controls = animate(0, earnedToday, {
      duration: 0.7,
      ease: SETTLE,
      onUpdate: (value) => {
        if (countRef.current) countRef.current.textContent = String(Math.round(value));
      },
    });
    return () => controls.stop();
  }, [earnedToday, reducedMotion]);

  return (
    <div
      className="absolute top-[calc(100%+10px)] right-0 z-[6] grid w-[280px] gap-4 rounded-[18px] border border-line bg-white p-5 text-left shadow-[0_8px_24px_rgba(20,20,20,0.10)] dark:border-night-line dark:bg-night-card dark:shadow-none"
      role="dialog"
      aria-label="Your XP"
    >
      <div className="flex items-center gap-4">
        <span className="relative grid size-20 flex-none place-items-center">
          <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 80 80" fill="none" aria-hidden="true">
            <circle cx="40" cy="40" r={RING_RADIUS} strokeWidth="7" className="stroke-neutral-200 dark:stroke-neutral-800" />
            <motion.circle
              cx="40"
              cy="40"
              r={RING_RADIUS}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={RING_LENGTH}
              className={reached ? "stroke-[#04adc0]" : "stroke-blue-600 dark:stroke-blue-400"}
              initial={{ strokeDashoffset: reducedMotion ? RING_LENGTH * (1 - share) : RING_LENGTH }}
              animate={{ strokeDashoffset: RING_LENGTH * (1 - share) }}
              transition={{ duration: 0.7, ease: SETTLE }}
            />
          </svg>
          {reached ? (
            <CheckIcon className="size-6 text-[#04adc0]" />
          ) : (
            <span className="text-[15px] font-semibold text-neutral-800 tabular-nums dark:text-night-ink">{Math.round(share * 100)}%</span>
          )}
        </span>
        <div className="grid min-w-0 gap-1">
          <span className="text-[11px] font-semibold tracking-[.08em] text-ink-soft uppercase dark:text-night-soft">Today</span>
          <p className="m-0 flex items-baseline gap-1.5 text-neutral-800 dark:text-night-ink">
            <strong ref={countRef} className="text-[30px] leading-none font-semibold tracking-[-0.03em] tabular-nums">
              {earnedToday}
            </strong>
            <span className="text-sm font-medium text-ink-soft dark:text-night-soft">/ {xpGoal} XP</span>
          </p>
          {reached ? (
            <p className="m-0 text-[13px] font-medium text-[#065f6b] dark:text-[#04adc0]">Daily goal reached</p>
          ) : (
            <p className="m-0 text-[13px] font-medium text-ink-soft dark:text-night-soft">{remaining} XP to your daily goal</p>
          )}
        </div>
      </div>
      <p className="m-0 flex items-center justify-between border-t border-line pt-3.5 text-[13px] text-ink-soft dark:border-night-line dark:text-night-soft">
        Total XP
        <strong className="text-sm font-semibold text-neutral-800 tabular-nums dark:text-night-ink">{totalXp.toLocaleString()}</strong>
      </p>
    </div>
  );
}
