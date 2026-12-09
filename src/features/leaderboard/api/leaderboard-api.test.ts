import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "~/lib/api/api-error";

const apiRequest = vi.hoisted(() => vi.fn());
vi.mock("~/lib/api/api-client", () => ({ apiRequest }));

import { chooseRival, getCompetitorProfile, getHeadToHead, getLeaderboard } from "./leaderboard-api";

const standing = (id: string, score: number, isCurrentUser = false) => ({ id, name: `Learner ${id}`, role: "", tag: null, score, rank: 1, isCurrentUser, delta: null });
const league = { name: "Silver League", color: "#c7c9d1", promoteCount: 5, demoteCount: 3 };

beforeEach(() => {
  apiRequest.mockReset();
});

describe("getLeaderboard", () => {
  it("shows the cohort as the server ranked it, with the learner's own coins", async () => {
    apiRequest.mockResolvedValue({ enrolled: true, tier: 1, league, standings: [standing("a", 40), standing("me", 25, true)] });

    const board = await getLeaderboard();

    expect(apiRequest).toHaveBeenCalledOnce();
    expect(board).toMatchObject({ joined: true, seasonCoins: 25, leagueIndex: 1, league });
    expect(board.standings.map((entry) => entry.id)).toEqual(["a", "me"]);
    expect(board.ladder).toHaveLength(5);
  });

  it("joins the season on first view and shows the board it returns", async () => {
    apiRequest
      .mockResolvedValueOnce({ enrolled: false, standings: [] })
      .mockResolvedValueOnce({ enrolled: true, tier: 0, league, standings: [standing("me", 5, true)] });

    const board = await getLeaderboard();

    expect(apiRequest).toHaveBeenLastCalledWith("leagues/current/enroll", { method: "POST" });
    expect(board).toMatchObject({ joined: true, seasonCoins: 5 });
  });

  it("stays off the board, on a placeholder league, until a lesson is finished", async () => {
    apiRequest
      .mockResolvedValueOnce({ enrolled: false, standings: [] })
      .mockRejectedValueOnce(new ApiError(409, "FIRST_LESSON_REQUIRED", "Complete a verified lesson before joining."));

    const board = await getLeaderboard();

    expect(board).toMatchObject({ joined: false, seasonCoins: 0, standings: [], leagueIndex: 0 });
    expect(board.league.name).toBe("Bronze League");
  });

  it("fails when joining fails for any other reason", async () => {
    apiRequest.mockResolvedValueOnce({ enrolled: false, standings: [] }).mockRejectedValueOnce(new ApiError(503, "UNAVAILABLE", "down"));

    await expect(getLeaderboard()).rejects.toThrow("down");
  });
});

describe("head-to-head", () => {
  const state = {
    week_start: "2026-12-06T22:00:00Z",
    week_end: "2026-12-13T22:00:00Z",
    match: null,
    candidates: [standing("rival", 12)],
    record: { points: 4, wins: 1, draws: 1, losses: 0 },
  };

  it("has no match until a rival is picked", async () => {
    apiRequest.mockResolvedValue(state);

    const data = await getHeadToHead();

    expect(data).toMatchObject({ weekStart: state.week_start, match: null, record: state.record });
    expect(data.candidates).toHaveLength(1);
  });

  it("reads the week's coins from the match", async () => {
    apiRequest.mockResolvedValue({ ...state, match: { rival: standing("rival", 12), user_score: 7, rival_score: 9, points: null } });

    expect((await getHeadToHead()).match).toMatchObject({ userCoins: 7, rivalCoins: 9, rival: { id: "rival" } });
  });

  it("picks a rival for the week it was shown", async () => {
    apiRequest.mockResolvedValue({ ...state, match: { rival: standing("rival", 12), user_score: 0, rival_score: 0, points: null } });

    const data = await chooseRival("rival", state.week_start);

    expect(apiRequest).toHaveBeenCalledWith("leagues/head-to-head", { method: "POST", body: { rival_id: "rival", week_start: state.week_start } });
    expect(data.match?.rival.id).toBe("rival");
  });
});

describe("getCompetitorProfile", () => {
  it("keeps counts the server leaves out as null", async () => {
    apiRequest.mockResolvedValue({ streakDays: 3, conceptsWithCorrectEvidence: 8, conceptsMastered: null, reinforcementChecks: 2, projectMilestones: null, recentProof: "Finished a lesson" });

    expect(await getCompetitorProfile("u1")).toEqual({
      streakDays: 3,
      conceptsWithCorrectEvidence: 8,
      conceptsMastered: null,
      reinforcementChecks: 2,
      projectMilestones: null,
      recentProof: "Finished a lesson",
    });
    expect(apiRequest).toHaveBeenCalledWith("leagues/current/competitors/u1");
  });
});
