import { apiRequest } from "~/lib/api/api-client";
import type { LeaderboardEntry } from "~/types/leaderboard";
import type { PrivateLeague, PrivateLeaguesData } from "~/types/private-leagues";

export const PRIVATE_LEAGUES_KEY = ["private-leagues"];

const INVITE_CODE = /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/;

// A league as the server lists it, and with its board. `code` is only sent to the lead.
type BackendLeague = {
  id: string;
  name: string;
  emoji: string;
  kind: PrivateLeague["kind"];
  organizerOnly: boolean;
  code: string | null;
  capacity: number;
};
type BackendLeagueDetail = BackendLeague & {
  openSpots: number;
  standings: LeaderboardEntry[];
};

const toLeague = ({ id, name, emoji, kind, organizerOnly, code, capacity, openSpots, standings }: BackendLeagueDetail): PrivateLeague => ({
  id,
  name,
  emoji,
  kind,
  organizerOnly,
  code,
  isLead: code !== null,
  capacity,
  openSpots,
  standings,
});

// Every league the learner is in, each with its board for this season.
export async function getPrivateLeagues(): Promise<PrivateLeaguesData> {
  const leagues = await apiRequest<BackendLeague[]>("private-leagues");
  const details = await Promise.all(leagues.map((league) => apiRequest<BackendLeagueDetail>(`private-leagues/${league.id}`)));
  return { leagues: details.map(toLeague) };
}

// Creating is keyed, so a retried request never makes a second league.
export async function createPrivateLeague(name: string, emoji: string, kind: PrivateLeague["kind"], organizerOnly: boolean) {
  if (!name.trim()) throw new Error("Enter a league name.");
  const league = await apiRequest<BackendLeague>("private-leagues", {
    method: "POST",
    body: { name: name.trim(), emoji, kind, organizer_only: kind === "class" && organizerOnly },
    headers: { "idempotency-key": crypto.randomUUID() },
  });
  return { data: await getPrivateLeagues(), id: league.id };
}

export async function joinPrivateLeague(value: string) {
  const code = value.trim().toUpperCase();
  if (!INVITE_CODE.test(code)) throw new Error("Invite codes are 6 letters and numbers — double-check it.");
  const league = await apiRequest<BackendLeague>("private-leagues/join", { method: "POST", body: { code } });
  return { data: await getPrivateLeagues(), id: league.id };
}

// The lead's settings: one change at a time. A removed member cannot rejoin,
// and a new code retires the old one.
export async function updatePrivateLeague(id: string, changes: { name?: string; removeMember?: string; regenerateCode?: boolean }) {
  if (changes.name !== undefined) {
    if (!changes.name.trim()) throw new Error("Enter a league name.");
    await apiRequest(`private-leagues/${id}`, { method: "PUT", body: { name: changes.name.trim() } });
  }
  if (changes.removeMember) await apiRequest(`private-leagues/${id}/members/${changes.removeMember}/remove`, { method: "POST" });
  if (changes.regenerateCode) await apiRequest(`private-leagues/${id}/invite`, { method: "POST", headers: { "idempotency-key": crypto.randomUUID() } });
  return getPrivateLeagues();
}

// Members can leave; the lead cannot.
export async function leavePrivateLeague(id: string) {
  await apiRequest(`private-leagues/${id}/leave`, { method: "POST" });
  return getPrivateLeagues();
}
