"use client";

import { useRouter } from "next/navigation";

export type LeaderboardTab = "official" | "h2h" | "private";

// Each view has a page of its own, so it can be linked to and the back button works.
const TABS: { id: LeaderboardTab; label: string; route: string }[] = [
  { id: "official", label: "League", route: "/leaderboard" },
  { id: "h2h", label: "Head-to-head", route: "/leaderboard/head-to-head" },
  { id: "private", label: "Private", route: "/leaderboard/private" },
];

// The three boards are siblings, so they share one switch at the top of each
// instead of links tucked inside the league's own card.
export function LeaderboardTabs({ view }: { view: LeaderboardTab }) {
  const router = useRouter();

  return (
    <nav
      aria-label="Leaderboards"
      className="flex justify-self-center rounded-full bg-white p-1 shadow-[0_1px_3px_rgba(20,20,20,0.06)] max-tab:w-full dark:bg-[#1a1a1c] dark:shadow-none"
    >
      {TABS.map((tab) => {
        const current = tab.id === view;
        return (
          <button
            key={tab.id}
            type="button"
            aria-current={current ? "page" : undefined}
            onClick={() => !current && router.push(tab.route)}
            className={`focus-ring min-h-10 rounded-full px-5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap max-tab:flex-1 max-tab:px-1 max-tab:text-[13px]${
              current
                ? "bg-[#e9f2ff] text-[#073c72] dark:bg-[#2a293c] dark:text-night-ink"
                : "text-ink-soft hover:text-neutral-800 dark:text-night-soft dark:hover:text-night-ink"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
