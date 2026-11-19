"use client";

import { motion, useReducedMotion } from "motion/react";
import type { DerivedLesson } from "../api/paths-api";

type LessonState = DerivedLesson["derivedState"];

// A platform is a side, a top face and one inset disc. The road is Devy's navy
// throughout: the current tile is the brightest thing on it, finished tiles
// step back a shade, and tiles still ahead are quiet greys.
const PALETTES = {
  available: { base: "#33343a", rim: "#55565e", center: "#73747d", symbol: "#eeeef1" },
  current: { base: "#28346f", rim: "#3f51ad", center: "#5266c9", symbol: "#fff" },
  completed: { base: "#1f2857", rim: "#303d85", center: "#3d4c9f", symbol: "#d3daff" },
  locked: { base: "#27282c", rim: "#3b3c41", center: "#4a4b51", symbol: "#8f9096" },
} satisfies Record<LessonState, Record<string, string>>;

// A checkpoint is the one milestone on the road. Its platform matches the
// others; the flag is the only gold, so it reads as a marker, not a prize.
const CHECKPOINT_FLAG = { open: "#f5b638", locked: "#6f5a2c" };

// The platform a lesson stands on. Colours are animated rather than swapped, so
// a lesson moving from available to current to completed morphs through its
// palette instead of snapping.
export function LessonPedestalIcon({
  state,
  checkpoint = false,
  selected = false,
}: {
  state: LessonState;
  checkpoint?: boolean;
  selected?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const palette = { ...PALETTES[state] };
  if (state === "available" && selected) palette.center = "#7f97c4";
  const morph = { duration: reducedMotion ? 0 : 0.35 };

  return (
    <svg className="h-[168px] w-40 shrink-0 transition-transform duration-150" viewBox="0 0 128 134" fill="none" aria-hidden="true">
      <ellipse cx="64" cy="122" rx="40" ry="7" fill="#09090b" opacity=".3" />
      <motion.path animate={{ fill: palette.base }} transition={morph} d="M22 90c0-9 19-17 42-17s42 8 42 17v16c0 9-19 16-42 16s-42-7-42-16V90Z" />
      <motion.ellipse animate={{ fill: palette.rim }} transition={morph} cx="64" cy="90" rx="42" ry="17" />
      <motion.ellipse animate={{ fill: palette.center }} transition={morph} cx="64" cy="89" rx="26" ry="10" />

      {/* A quiet pulse for "available": present and tappable, but nowhere near
          as loud as the current tile's beacon. */}
      {state === "available" && !reducedMotion && (
        <motion.ellipse
          cx="64"
          cy="89"
          rx="26"
          ry="10"
          fill="none"
          stroke={palette.symbol}
          strokeWidth="1.5"
          animate={{ opacity: [0.25, 0.6, 0.25] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {checkpoint && (
        <g fill={state === "locked" ? CHECKPOINT_FLAG.locked : CHECKPOINT_FLAG.open}>
          <path d="M64 64V34" stroke={state === "locked" ? CHECKPOINT_FLAG.locked : CHECKPOINT_FLAG.open} strokeWidth="5" strokeLinecap="round" />
          <path d="M67 35h24l-7 8 7 8H67V35Z" />
        </g>
      )}

      {/* The mark lies on the disc, so it is squashed to the disc's own slope, and rises a
          hair when the tile is hovered (the row is the `group`) so it parallaxes off the base. */}
      <g transform="translate(64 88) scale(1 .68) translate(-64 -88)">
        <g className="transition-transform duration-200 group-hover:-translate-y-[2px] motion-reduce:transition-none">
          {/* Mounts the moment a lesson is completed, so the check draws in and settles. */}
          {state === "completed" && (
            <motion.g
              style={{ transformOrigin: "64px 88px" }}
              initial={reducedMotion ? false : { scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 14 }}
            >
              {/* The check stands up off the disc: a darker copy of it, nudged down, is its thickness. */}
              <path d="m60 87.5 3.2 3.2 6.8-7.7" transform="translate(0 2)" stroke={palette.base} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <motion.path
                d="m60 87.5 3.2 3.2 6.8-7.7"
                stroke={palette.symbol}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
              />
            </motion.g>
          )}
          {state === "locked" && (
            <g transform="translate(64 88) scale(.8) translate(-64 -88)">
              <path d="M60.5 85.5v-2.5a3.5 3.5 0 0 1 7 0v2.5" stroke={palette.symbol} strokeWidth="2.4" strokeLinecap="round" fill="none" />
              <rect x="58" y="85" width="12" height="9" rx="2.2" fill={palette.symbol} />
              <circle cx="64" cy="88.6" r="1.3" fill={palette.center} />
            </g>
          )}
          {(state === "current" || state === "available") && <circle cx="64" cy="88" r={state === "current" ? 6 : 4} fill={palette.symbol} />}
        </g>
      </g>
    </svg>
  );
}
