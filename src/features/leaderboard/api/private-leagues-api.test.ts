import { beforeEach, describe, expect, it, vi } from "vitest";

const apiRequest = vi.hoisted(() => vi.fn());
vi.mock("~/lib/api/api-client", () => ({ apiRequest }));

import { createPrivateLeague, getPrivateLeagues, joinPrivateLeague, leavePrivateLeague, updatePrivateLeague } from "./private-leagues-api";

const summary = (id: string, code: string | null) => ({ id, name: `League ${id}`, emoji: "🚀", kind: "friends", organizerOnly: false, code, capacity: 7 });
const detail = (id: string, code: string | null) => ({ ...summary(id, code), openSpots: 5, standings: [{ id: "me", name: "Ada", score: 12, rank: 1, isCurrentUser: true, role: "", tag: null, delta: null }] });

// Writes answer with a league; reads list the leagues, then one detail per league.
const serveLeagues = (...leagues: ReturnType<typeof detail>[]) =>
  apiRequest.mockImplementation(async (path: string, options?: { method?: string }) => {
    if (options?.method) return summary("new", "ABC234");
    if (path === "private-leagues") return leagues.map((league) => summary(league.id, league.code));
    return leagues.find((league) => path === `private-leagues/${league.id}`);
  });

beforeEach(() => {
  apiRequest.mockReset();
});

describe("getPrivateLeagues", () => {
  it("reads each league's board, and only the lead holds the code", async () => {
    serveLeagues(detail("a", "ABC234"), detail("b", null));

    const { leagues } = await getPrivateLeagues();

    expect(leagues.map((league) => [league.id, league.isLead, league.code])).toEqual([["a", true, "ABC234"], ["b", false, null]]);
    expect(leagues[0]).toMatchObject({ openSpots: 5, capacity: 7 });
    expect(leagues[0].standings[0]).toMatchObject({ id: "me", score: 12, isCurrentUser: true });
  });
});

describe("league changes", () => {
  it("creates a league with a fresh idempotency key, organizer-only only for classes", async () => {
    serveLeagues(detail("new", "ABC234"));

    const { id } = await createPrivateLeague("  Study Crew ", "🚀", "friends", true);

    const [path, options] = apiRequest.mock.calls[0];
    expect(path).toBe("private-leagues");
    expect(options).toMatchObject({ method: "POST", body: { name: "Study Crew", emoji: "🚀", kind: "friends", organizer_only: false } });
    expect(options.headers["idempotency-key"]).toMatch(/^[0-9a-f-]{36}$/);
    expect(id).toBe("new");
  });

  it("checks a code's shape before sending it", async () => {
    await expect(joinPrivateLeague("abc")).rejects.toThrow("6 letters");
    expect(apiRequest).not.toHaveBeenCalled();

    serveLeagues(detail("new", null));
    await joinPrivateLeague(" abc234 ");
    expect(apiRequest).toHaveBeenCalledWith("private-leagues/join", { method: "POST", body: { code: "ABC234" } });
  });

  it("sends each lead setting to its own route", async () => {
    serveLeagues(detail("a", "ABC234"));

    await updatePrivateLeague("a", { name: " New name " });
    await updatePrivateLeague("a", { removeMember: "u2" });
    await updatePrivateLeague("a", { regenerateCode: true });

    expect(apiRequest).toHaveBeenCalledWith("private-leagues/a", { method: "PUT", body: { name: "New name" } });
    expect(apiRequest).toHaveBeenCalledWith("private-leagues/a/members/u2/remove", { method: "POST" });
    expect(apiRequest).toHaveBeenCalledWith("private-leagues/a/invite", { method: "POST", headers: { "idempotency-key": expect.any(String) } });
  });

  it("leaves and returns the leagues still joined", async () => {
    serveLeagues();

    expect(await leavePrivateLeague("a")).toEqual({ leagues: [] });
    expect(apiRequest).toHaveBeenCalledWith("private-leagues/a/leave", { method: "POST" });
  });
});
