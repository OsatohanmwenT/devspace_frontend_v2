"use client";

import { useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { announceArrival, clearArrival } from "~/features/lesson";
import { useToast } from "~/providers/toast-provider";
import { startPath } from "../api/paths-api";

// Devy's trip from the roadmap to the lesson, in order:
// - liftoff: the rig crouches on the launchpad and takes off in place.
// - clearing: he is in the air; the roadmap dims while the pad drops away.
// - glide: he crosses to the middle of the lesson's intro scene as it fades in.
// - landed: he settles there and the lesson's name arrives under him.
// - leaving: the intro clears and the lesson opens.
// He never leaves the screen, so the intro is one continuous beat.
export type LaunchPhase = "liftoff" | "clearing" | "glide" | "landed" | "leaving";

export type LaunchBox = { left: number; top: number; width: number; height: number };

export type LaunchFlight = {
  phase: LaunchPhase;
  // Where Devy's canvas sat on the roadmap, in viewport coordinates.
  box: LaunchBox;
  // The rig reports it has left the pad.
  onAirborne: () => void;
  // Devy has reached his spot in the intro scene.
  onLanded: () => void;
};

// The rig reports "airborne" as Devy leaves the pad, but the pad is part of
// the same canvas and takes about this long to fall out of frame. Gliding any
// sooner would carry it along.
// If the rig never reports in (a renamed state, a slow device), leave anyway
// so the learner is not stuck.
const CLEAR_OF_PAD_MS = 900;
const AIRBORNE_FALLBACK_MS = 4000;
// How long the lesson's name is held on screen, then how long the intro takes
// to clear before the lesson opens.
const HOLD_MS = 1500;
const CLEAR_INTRO_MS = 260;

// Starting a lesson is the one way to choose a path: if it is not the active
// path it becomes it, and a toast offers an Undo in case the learner was only
// trying it out.
export function useLessonLaunch(pathId: string, pathTitle: string, initialActivePathId: string, currentLessonId: string | null) {
  const router = useRouter();
  const toast = useToast();
  const reducedMotion = useReducedMotion();
  const [activePathId, setActivePathId] = useState(initialActivePathId);
  const [startedIds, setStartedIds] = useState<string[]>([]);
  const [flightState, setFlightState] = useState<{ phase: LaunchPhase; box: LaunchBox } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const launching = useRef(false);
  const lesson = useRef("");

  // Next keeps this page alive when the learner moves on to the lesson and
  // restores it, state and all, when they come back. Leaving a launch half-done
  // would replay the flight and send them straight into the lesson again, so it
  // is cleared whenever the page goes away.
  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      setFlightState(null);
      launching.current = false;
    },
    [],
  );

  const open = (lessonId: string) => router.push(`/lesson/${lessonId}`);

  const advance = (from: LaunchPhase, to: LaunchPhase) =>
    setFlightState((state) => (state?.phase === from ? { ...state, phase: to } : state));

  const after = (ms: number, step: () => void) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(step, ms);
  };

  const glide = () => {
    // Covers both ways out of the pad: the rig's report and the fallback.
    advance("liftoff", "glide");
    advance("clearing", "glide");
  };

  const onAirborne = () => {
    // The rig stays in its airborne state all flight; only the first report counts.
    if (flightState?.phase !== "liftoff") return;
    advance("liftoff", "clearing");
    after(CLEAR_OF_PAD_MS, glide);
  };

  const onLanded = () => {
    advance("glide", "landed");
    after(HOLD_MS, () => {
      advance("landed", "leaving");
      // The intro scene stays up, empty, until the lesson takes over.
      after(CLEAR_INTRO_MS, () => {
        announceArrival(lesson.current);
        open(lesson.current);
      });
    });
  };

  const start = async (lessonId: string) => {
    if (launching.current) return;
    launching.current = true;
    lesson.current = lessonId;
    clearArrival();
    router.prefetch(`/lesson/${lessonId}`);
    setStartedIds((ids) => (ids.includes(lessonId) ? ids : [...ids, lessonId]));

    if (pathId !== activePathId) {
      const previous = await startPath(pathId);
      setActivePathId(pathId);
      toast(
        `Now learning ${pathTitle}`,
        previous
          ? {
              label: "Undo",
              onClick: () => {
                startPath(previous);
                setActivePathId(previous);
              },
            }
          : undefined,
      );
    }

    const tile = document.querySelector("[data-current-lesson]")?.getBoundingClientRect();
    const mascot = document.querySelector("[data-devy-flyer]")?.getBoundingClientRect();
    const onScreen = tile && tile.bottom > 0 && tile.top < window.innerHeight;
    if (reducedMotion || !onScreen || !mascot || lessonId !== currentLessonId) return open(lessonId);

    setFlightState({ phase: "liftoff", box: { left: mascot.left, top: mascot.top, width: mascot.width, height: mascot.height } });
    after(AIRBORNE_FALLBACK_MS, glide);
  };

  const flight: LaunchFlight | null = flightState && { ...flightState, onAirborne, onLanded };

  return { activePathId, startedIds, flight, start };
}
