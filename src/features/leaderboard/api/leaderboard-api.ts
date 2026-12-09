import { getDemoteCount, getLeague, getPromoteCount, LEAGUES } from "~/config/leagues";
import { readDb, writeDb } from "~/mocks/mock-db";
import { apiRequest } from "~/lib/api/api-client";
import { isApiError } from "~/lib/api/api-error";
import type { LeaderboardEntry, LeaderboardLeague, RivalProfile } from "~/types/leaderboard";

export const LEADERBOARD_KEY = ["leaderboard"];
export const HEAD_TO_HEAD_KEY = ["head-to-head"];

// The official league as the server sends it. `standings` is empty and `league`
// absent until the learner has joined this season's cohort.
type BackendStanding = Omit<LeaderboardEntry, "tag" | "role"> & { role: string; tag: "PRO" | null };
type BackendBoard = {
  enrolled: boolean;
  standings: BackendStanding[];
  tier?: number | null;
  league?: LeaderboardLeague | null;
};
type BackendMatch = {
  rival: BackendStanding;
  user_score: number;
  rival_score: number;
  points: number | null;
};
type BackendHeadToHead = {
  week_start: string;
  week_end: string;
  match: BackendMatch | null;
  candidates: BackendStanding[];
  record: HeadToHeadRecord;
};
type BackendCompetitor = {
  streakDays: number;
  conceptsWithCorrectEvidence: number;
  conceptsMastered: number | null;
  reinforcementChecks: number;
  projectMilestones: number | null;
  recentProof: string;
};

export type LeaderboardLadderTier = { id: string; name: string; color: string };

export type LeaderboardData = {
  // In this season's cohort. Until then there are no standings to show.
  joined: boolean;
  seasonCoins: number;
  league: LeaderboardLeague;
  // Every league, and the index of the learner's own.
  ladder: LeaderboardLadderTier[];
  leagueIndex: number;
  standings: LeaderboardEntry[];
};

export type HeadToHeadRecord = { points: number; wins: number; draws: number; losses: number };

export type HeadToHeadData = {
  // Echoed back when picking a rival, so a pick made after the week turns is refused.
  weekStart: string;
  timeLeft: string;
  // Null until a rival has been picked for the week; a pick locks until the reset.
  match: { rival: LeaderboardEntry; userCoins: number; rivalCoins: number } | null;
  candidates: LeaderboardEntry[];
  record: HeadToHeadRecord;
};

// Joining needs one verified lesson, so a learner who has not done one yet
// stays off the board rather than failing the page.
async function enroll(): Promise<BackendBoard | null> {
  try {
    return await apiRequest<BackendBoard>("leagues/current/enroll", { method: "POST" });
  } catch (error) {
    if (isApiError(error) && error.status === 409) return null;
    throw error;
  }
}

export async function getLeaderboard(): Promise<LeaderboardData> {
  let board = await apiRequest<BackendBoard>("leagues/current");
  if (!board.enrolled) board = (await enroll()) ?? board;

  const leagueIndex = board.tier ?? 0;
  const fallback = getLeague(leagueIndex);

  return {
    joined: board.enrolled,
    seasonCoins: board.standings.find((entry) => entry.isCurrentUser)?.score ?? 0,
    league: board.league ?? { name: fallback.name, color: fallback.color, promoteCount: getPromoteCount(fallback), demoteCount: getDemoteCount(fallback) },
    ladder: LEAGUES.map(({ id, name, color }) => ({ id, name, color })),
    leagueIndex,
    standings: board.standings,
  };
}

const timeLeft = (endsAt: string, now: number) => {
  const hours = Math.max(0, Math.floor((new Date(endsAt).getTime() - now) / 3_600_000));
  return `${Math.floor(hours / 24)}d ${hours % 24}h left`;
};

const mapHeadToHead = ({ week_start, week_end, match, candidates, record }: BackendHeadToHead): HeadToHeadData => ({
  weekStart: week_start,
  timeLeft: timeLeft(week_end, Date.now()),
  match: match && { rival: match.rival, userCoins: match.user_score, rivalCoins: match.rival_score },
  candidates,
  record,
});

export async function getHeadToHead(): Promise<HeadToHeadData> {
  return mapHeadToHead(await apiRequest<BackendHeadToHead>("leagues/head-to-head"));
}

export async function chooseRival(rivalId: string, weekStart: string): Promise<HeadToHeadData> {
  return mapHeadToHead(await apiRequest<BackendHeadToHead>("leagues/head-to-head", { method: "POST", body: { rival_id: rivalId, week_start: weekStart } }));
}

// What the server shares about a cohort member. Mastery and project counts are
// only sent when they are known.
export async function getCompetitorProfile(id: string): Promise<RivalProfile> {
  const profile = await apiRequest<BackendCompetitor>(`leagues/current/competitors/${id}`);
  return {
    streakDays: profile.streakDays,
    conceptsWithCorrectEvidence: profile.conceptsWithCorrectEvidence,
    conceptsMastered: profile.conceptsMastered,
    reinforcementChecks: profile.reinforcementChecks,
    projectMilestones: profile.projectMilestones,
    recentProof: profile.recentProof,
  };
}

// Which page introductions the learner has dismissed. Only this device knows.
export const getSeenIntroductions = async () => readDb().seenPageIntroductions ?? {};

export function markLeaderboardIntroSeen(id: string) {
  const db = readDb();
  writeDb({ ...db, seenPageIntroductions: { ...db.seenPageIntroductions, [id]: true } });
}
