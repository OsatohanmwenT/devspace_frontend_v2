"use client";

import { Drawer } from "~/components/ui/drawer";
import { BADGE_CATEGORIES, MAX_FEATURED_BADGES, type Badge } from "../lib/badges";
import { BadgeCoin } from "./badge-coin";
import { FAINT, INK, MUTED } from "./profile-card";

type BadgesDrawerProps = { badges: Badge[]; pinnedIds: string[]; onTogglePin: (id: string) => void; onClose: () => void };

function PinIcon() {
  return (
    <svg className="size-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 3h6l-1 6 4 3v2H6v-2l4-3-1-6ZM12 14v7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

// The whole collection, grouped by ladder. Up to three earned badges can be
// pinned to show beside the name.
export function BadgesDrawer({ badges, pinnedIds, onTogglePin, onClose }: BadgesDrawerProps) {
  const earnedCount = badges.filter((badge) => badge.earned).length;

  return (
    <Drawer title="Badges" subtitle={`${earnedCount} of ${badges.length} collected`} onClose={onClose}>
      <div className="grid gap-7">
        <p className={`m-0 text-[13px] leading-[1.55] ${MUTED}`}>
          Pin up to {MAX_FEATURED_BADGES} earned badges to show beside your name. With none pinned, your best badge from each category is shown.
        </p>

        {BADGE_CATEGORIES.map((category) => {
          const group = badges.filter((badge) => badge.category === category.id);
          if (group.length === 0) return null;
          return (
            <section key={category.id} className="grid gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className={`m-0 text-xs font-semibold tracking-[.08em] uppercase ${MUTED}`}>{category.label}</h3>
                <span className={`text-xs tabular-nums ${FAINT}`}>
                  {group.filter((badge) => badge.earned).length} / {group.length}
                </span>
              </div>
              <ul className="m-0 grid list-none gap-1 p-0">
                {group.map((badge) => {
                  const pinned = pinnedIds.includes(badge.id);
                  return (
                    <li key={badge.id} className={`flex items-center gap-3.5 rounded-xl px-2 py-2 ${pinned ? "bg-[#6699ec]/10" : ""}`}>
                      <BadgeCoin badge={badge} size={44} />
                      <div className="grid min-w-0 flex-1 gap-0.5">
                        <span className={`text-sm font-semibold ${badge.earned ? INK : MUTED}`}>{badge.label}</span>
                        <span className={`text-[12.5px] leading-[1.4] ${FAINT}`}>
                          {badge.description}
                          {!badge.earned && badge.progress && (
                            <span className="tabular-nums">
                              {" "}
                              · {badge.progress.current} of {badge.progress.target}
                            </span>
                          )}
                        </span>
                      </div>
                      {badge.earned ? (
                        <button
                          type="button"
                          aria-pressed={pinned}
                          onClick={() => onTogglePin(badge.id)}
                          className={`focus-ring inline-flex min-h-8 flex-none items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                            pinned ? "bg-[#6699ec] text-white" : `${MUTED} hover:bg-black/5 hover:text-neutral-800 dark:hover:bg-white/5 dark:hover:text-night-ink`
                          }`}
                        >
                          <PinIcon />
                          {pinned ? "Pinned" : "Pin"}
                        </button>
                      ) : (
                        <span className={`flex-none text-xs ${FAINT}`}>Locked</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </Drawer>
  );
}
