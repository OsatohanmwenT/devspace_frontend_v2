import { Fragment } from "react";
import { TierMedal } from "~/components/ui/tier-medal";
import type { LeaderboardLadderTier } from "../api/leaderboard-api";

const SR_ONLY = "absolute -m-px h-px w-px overflow-hidden whitespace-nowrap border-0 p-0 [clip:rect(0,0,0,0)]";

type LeagueLadderProps = {
  tiers: LeaderboardLadderTier[];
  currentIndex: number;
};

// Every league in order, as one quiet strip under the learner's standing:
// leagues already reached, their own a little larger, the rest still locked.
export function LeagueLadder({ tiers, currentIndex }: LeagueLadderProps) {
  return (
    <div className="flex w-full items-center gap-2" aria-label="League progression" role="list">
      {tiers.map((tier, index) => {
        const state = index === currentIndex ? "current" : index < currentIndex ? "default" : "locked";
        return (
          <Fragment key={tier.id}>
            {index > 0 && <span aria-hidden="true" className={`h-px min-w-2 flex-1 ${index <= currentIndex ? "bg-[#c9c7c0] dark:bg-[#56565c]" : "bg-[#ebe9e4] dark:bg-[#2e2e30]"}`} />}
            <span role="listitem" className="flex-none">
              <TierMedal color={tier.color} state={state} size={state === "current" ? 34 : 24} />
              <span className={SR_ONLY}>
                {tier.name} — {state === "current" ? "your league" : state === "default" ? "unlocked" : "locked"}
              </span>
            </span>
          </Fragment>
        );
      })}
    </div>
  );
}
