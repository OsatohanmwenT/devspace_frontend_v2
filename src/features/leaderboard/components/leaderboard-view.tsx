"use client";

import { PageNotice } from "~/components/ui/page-notice";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PageIntroStages, type IntroStage } from "~/components/ui/page-intro-stages";
import { getSeenIntroductions, markLeaderboardIntroSeen } from "../api/leaderboard-api";
import { OfficialBoard } from "./official-board";
import { PrivateLeaguesView } from "./private-leagues-view";
import { HeadToHeadView } from "./side-views";
import { PageLoader } from "~/components/ui/spinner";

type View = "official" | "h2h" | "private";

// Each view has a page of its own, so it can be linked to and the back button works.
const ROUTES: Record<View, string> = { official: "/leaderboard", h2h: "/leaderboard/head-to-head", private: "/leaderboard/private" };

const INTROS: Record<View, { id: string; stages: IntroStage[]; action: string; label: string }> = {
  official: {
    id: "leaderboard",
    action: "See the board",
    label: "About leagues",
    stages: [
      { title: "Welcome to Leagues", body: "Track your progress with other learners on a seasonal leaderboard.", mood: "neutral" },
      { title: "Earn Devy Coins to get ahead", body: "Finish lessons and practice sessions to climb this season’s standings.", mood: "neutral" },
      { title: "Level up each season", body: "When the season ends, the top of the board moves up to a tougher league.", mood: "celebrating" },
    ],
  },
  h2h: {
    id: "h2h",
    action: "See this week's matchup",
    label: "About head-to-head",
    stages: [
      { title: "Weekly rivalries", body: "Each week you’re matched one-on-one against a rival, with the whole matchup visible as it happens.", mood: "neutral" },
      { title: "Win = 3, draw = 1, loss = 0", body: "Whoever earns more verified Devy Coins during the week wins the matchup. Points add up all season.", mood: "neutral" },
      { title: "Rivalry only", body: "Head-to-head never touches your official coins, rank, or rewards — it’s bragging rights, not another economy.", mood: "celebrating" },
    ],
  },
  private: {
    id: "private-leagues",
    action: "See private leagues",
    label: "About private leagues",
    stages: [
      { title: "Compete with your circle", body: "Create a league or join one with a code to race friends, separate from the official board.", mood: "neutral" },
      { title: "Same coins, just among friends", body: "Private leagues use your Season Devy Coins. Your official rank stays unchanged.", mood: "neutral" },
      { title: "Invite with a code", body: "Share your invite code or link so friends can jump straight in.", mood: "celebrating" },
    ],
  },
};

function LeaderboardContent({ initialSeen, view }: { initialSeen: Record<string, boolean>; view: View }) {
  const router = useRouter();
  const [seen, setSeen] = useState(initialSeen);
  const intro = INTROS[view];

  if (!seen[intro.id]) {
    return (
      <PageIntroStages
        stages={intro.stages}
        finalActionLabel={intro.action}
        ariaLabel={intro.label}
        onDone={() => {
          markLeaderboardIntroSeen(intro.id);
          setSeen({ ...seen, [intro.id]: true });
        }}
      />
    );
  }
  if (view === "h2h") return <HeadToHeadView onBack={() => router.push(ROUTES.official)} />;
  if (view === "private") return <PrivateLeaguesView onBack={() => router.push(ROUTES.official)} />;
  return <OfficialBoard onOpenView={(next) => router.push(ROUTES[next])} />;
}

export function LeaderboardView({ view = "official" }: { view?: View }) {
  const seen = useQuery({ queryKey: ["leaderboard-introductions"], queryFn: getSeenIntroductions, staleTime: Infinity });

  if (!seen.data && seen.isError) return <PageNotice title="We couldn’t open the leaderboard" retry={() => seen.refetch()} />;
  if (!seen.data) return <PageLoader />;
  return <LeaderboardContent initialSeen={seen.data} view={view} />;
}
