"use client";

import { PageNotice } from "~/components/ui/page-notice";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import type { LeaderboardEntry } from "~/types/leaderboard";
import { getCompetitorProfile, getLeaderboard, LEADERBOARD_KEY } from "../api/leaderboard-api";
import { getBoardWindow } from "../lib/board-window";
import { getZoneSummary } from "../lib/zone-summary";
import { CompetitorDrawer } from "./competitor-drawer";
import { LeagueHeader } from "./league-header";
import { StandingsList } from "./standings-list";
import { PageLoader } from "~/components/ui/spinner";

// Standings move as everyone earns coins, so the board is read again every minute.
const REFRESH_MS = 60 * 1000;

export function OfficialBoard({ onOpenView }: { onOpenView: (view: "h2h" | "private") => void }) {
  const board = useQuery({ queryKey: LEADERBOARD_KEY, queryFn: getLeaderboard, refetchInterval: REFRESH_MS });
  const data = board.data;
  const [selected, setSelected] = useState<LeaderboardEntry | null>(null);

  const items = useMemo(() => {
    const summary = data ? getZoneSummary(data.standings, data.league) : null;
    return data && summary ? getBoardWindow(data.standings, summary) : [];
  }, [data]);

  if (!data) {
    return board.isError ? (
      <PageNotice title="We couldn’t load the leaderboard" retry={() => board.refetch()} />
    ) : (
      <PageLoader />
    );
  }
  const { joined } = data;

  return (
    <main className="mx-auto grid w-[min(100%,1160px)] gap-8 px-[22px] pt-8 pb-16 max-[900px]:px-[18px] max-tab:pt-6" aria-label="Leaderboard">
      <LeagueHeader data={data} onOpenView={onOpenView} />

      {joined && (items.length === 0 ? (
        <PageNotice inline title="No standings yet" text="Check back after the first scores come in." href="/paths" action="Go to paths" />
      ) : (
        <div className="mx-auto grid w-full max-w-[860px] gap-6">
          <StandingsList label={`${data.league.name} standings`} items={items} onSelect={setSelected} />
        </div>
      ))}

      {selected && <CompetitorDrawer entry={selected} leagueName={data.league.name} loadProfile={getCompetitorProfile} onClose={() => setSelected(null)} />}
    </main>
  );
}
