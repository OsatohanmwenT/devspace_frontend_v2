import type { LeaderboardEntry } from "./leaderboard";

export type PrivateLeague = {
  id: string;
  name: string;
  emoji: string;
  kind: "friends" | "class";
  // Only the lead is sent the invite code, and only the lead changes settings.
  code: string | null;
  isLead: boolean;
  // A class lead who runs the league without competing is not on the board.
  organizerOnly: boolean;
  capacity: number;
  openSpots: number;
  standings: LeaderboardEntry[];
};

export type PrivateLeaguesData = { leagues: PrivateLeague[] };
