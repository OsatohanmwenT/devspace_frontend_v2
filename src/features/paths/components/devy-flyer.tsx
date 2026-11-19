"use client";

import { useAnimate } from "motion/react";
import { useEffect, useEffectEvent, useRef, type ReactNode } from "react";
import type { LaunchFlight } from "../hooks/use-lesson-launch";

// Devy is a Rive canvas that only draws inside its own box, so the flight is
// the box itself crossing the screen: from his tile on the roadmap to the spot
// the intro scene keeps for him (see LaunchScene). He stays upright and stays
// in view the whole way, so the screen changes around him.
const GLIDE_S = 0.7;
const LEAVE_S = 0.22;

// Sideways he eases out, vertically he eases in and out, which bends the trip
// into a gentle arc instead of a straight diagonal.
const ACROSS = [0.22, 1, 0.36, 1] as const;
const UP = [0.65, 0, 0.35, 1] as const;

type DevyFlyerProps = {
  flight: LaunchFlight | null;
  children: ReactNode;
};

export function DevyFlyer({ flight, children }: DevyFlyerProps) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const scale = useRef(1);
  const phase = flight?.phase;
  const box = flight?.box;
  const grounded = flight === null;

  const landed = useEffectEvent(() => flight?.onLanded());

  useEffect(() => {
    if (phase !== "glide" || !box || !scope.current) return;
    const spot = document.querySelector("[data-devy-landing]")?.getBoundingClientRect();
    if (!spot) return landed();
    let cancelled = false;

    // Offsets are from where the canvas sits on the roadmap, centre to centre.
    const x = spot.left + spot.width / 2 - (box.left + box.width / 2);
    const y = spot.top + spot.height / 2 - (box.top + box.height / 2);
    scale.current = spot.width / box.width;
    const controls = animate(
      scope.current,
      { x, y, scale: scale.current },
      { x: { duration: GLIDE_S, ease: ACROSS }, y: { duration: GLIDE_S, ease: UP }, scale: { duration: GLIDE_S, ease: UP } },
    );
    controls.then(() => {
      if (!cancelled) landed();
    });

    return () => {
      cancelled = true;
      controls.stop();
    };
  }, [phase, box, animate, scope]);

  // He clears with the intro's text, so the scene is empty when the lesson opens.
  useEffect(() => {
    if (phase !== "leaving" || !scope.current) return;
    animate(scope.current, { opacity: 0, scale: scale.current * 0.94 }, { duration: LEAVE_S, ease: "easeIn" });
  }, [phase, animate, scope]);

  // Back on the roadmap Devy is home again, ready to land on the pad.
  useEffect(() => {
    if (grounded && scope.current) animate(scope.current, { x: 0, y: 0, scale: 1, opacity: 1 }, { duration: 0 });
  }, [grounded, animate, scope]);

  return (
    // The outer box holds the tile's space while the canvas lifts out of the layout.
    <span data-devy-flyer className="relative block h-[210px] w-[200px]">
      <span
        ref={scope}
        // Above the launch scene (z-100), the sticky headers and the lesson bar.
        className={flight ? "fixed z-[101] block" : "absolute inset-0 block"}
        style={flight ? { left: flight.box.left, top: flight.box.top, width: flight.box.width, height: flight.box.height } : undefined}
      >
        {children}
      </span>
    </span>
  );
}
