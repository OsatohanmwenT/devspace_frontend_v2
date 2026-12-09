"use client";

import { useRef } from "react";
import { useBuildIn } from "../hooks/use-build-in";
import { CASCADE } from "../lib/motion-presets";
import type { Option } from "../types";
import { StageTimeline } from "./stage-timeline";
import { WordReveal } from "./word-reveal";

export function RoleReveal({ role, stages }: { role: string; stages: Option[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  useBuildIn(rootRef, role, { mode: "scale" });

  return (
    <div ref={rootRef} className="grid w-full max-w-[620px] justify-items-center gap-6 text-center">
      <div className="grid justify-items-center gap-2">

        <p data-build data-build-order="0" className="m-0 text-sm font-medium text-blue-600 dark:text-blue-400">
          Here’s your path
        </p>
        <h1 className="m-0 font-display text-[clamp(26px,3.4vw,34px)] font-medium">
          <WordReveal text={role} delay={CASCADE.stagger} />
        </h1>

      </div>
      <StageTimeline stages={stages} label={`${role} learning path`} />
    </div>
  );
}
