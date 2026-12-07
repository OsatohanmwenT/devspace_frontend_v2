import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "~/lib/api/api-error";
import type { Profile } from "~/types/profile";
import { getProfile, saveProfile } from "./profile-api";

const apiRequest = vi.fn();
vi.mock("~/lib/api/api-client", () => ({ apiRequest: (...args: unknown[]) => apiRequest(...args) }));

const profile: Profile = {
  branch: "data",
  branchAnswer: "data",
  role: "data_analyst",
  roleAnswer: "data_analyst",
  stack: null,
  javascriptExperience: null,
  frameworkDecision: null,
  motivation: "advance_career",
  experience: "complete_beginner",
  rung: 1,
  startingPoint: "excel_fundamentals",
  projectInterest: ["dashboards"],
  immediateNeed: ["learn_basics"],
  dailyMinutes: 10,
  pathId: "data-analyst",
  completedAt: "Thu Nov 19 2026",
};

const store = new Map<string, string>();
const mocked = () => JSON.parse(store.get("devspace-mock-db") ?? "{}").profile;

beforeEach(() => {
  apiRequest.mockReset();
  store.clear();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  });
});

describe("getProfile", () => {
  it("returns the saved questionnaire and mirrors it for mock-backed screens", async () => {
    apiRequest.mockResolvedValue({ profile });

    expect(await getProfile()).toEqual(profile);
    expect(apiRequest).toHaveBeenCalledWith("learners/me/onboarding");
    expect(mocked()).toEqual(profile);
  });

  it.each([
    ["no saved questionnaire", new ApiError(404, "ONBOARDING_NOT_FOUND", "none")],
    ["a signed-out learner", new ApiError(401, "UNAUTHENTICATED", "sign in")],
  ])("returns null for %s and clears the mirror", async (_name, error) => {
    store.set("devspace-mock-db", JSON.stringify({ profile }));
    apiRequest.mockRejectedValue(error);

    expect(await getProfile()).toBeNull();
    expect(mocked()).toBeNull();
  });

  it("throws when the backend is unavailable", async () => {
    apiRequest.mockRejectedValue(new ApiError(503, "BACKEND_UNAVAILABLE", "down"));

    await expect(getProfile()).rejects.toMatchObject({ status: 503 });
  });
});

describe("saveProfile", () => {
  const account = { display_name: "", daily_minutes: 10, timezone: "Africa/Lagos" };

  it("wraps the profile with the contract version and timezone, then returns the server copy", async () => {
    apiRequest
      .mockResolvedValueOnce({ profile, availability: { canonicalPathId: "data_analyst" } })
      .mockResolvedValueOnce(account)
      .mockResolvedValueOnce({});

    expect(await saveProfile(profile)).toEqual(profile);

    const [path, options] = apiRequest.mock.calls[0];
    expect(path).toBe("learners/me/onboarding");
    expect(options).toMatchObject({ method: "PUT", body: { contractVersion: "frontend-6819cfb-v1", profile } });
    expect(typeof options.body.timezone).toBe("string");
  });

  it("sets the account's active path and fills a blank name", async () => {
    apiRequest
      .mockResolvedValueOnce({ profile, availability: { canonicalPathId: "data_analyst" } })
      .mockResolvedValueOnce(account)
      .mockResolvedValueOnce({});

    await saveProfile(profile);

    expect(apiRequest).toHaveBeenLastCalledWith("learners/me/profile", {
      method: "PUT",
      body: { display_name: "Learner", daily_minutes: 10, timezone: "Africa/Lagos", active_path_id: "data_analyst" },
    });
  });

  it("keeps a name the learner already has", async () => {
    apiRequest
      .mockResolvedValueOnce({ profile, availability: { canonicalPathId: "data_analyst" } })
      .mockResolvedValueOnce({ ...account, display_name: "Ada" })
      .mockResolvedValueOnce({});

    await saveProfile(profile);

    expect(apiRequest.mock.lastCall?.[1].body.display_name).toBe("Ada");
  });

  it("leaves the account alone when the backend has no path for these answers", async () => {
    apiRequest.mockResolvedValueOnce({ profile, availability: { canonicalPathId: null } });

    await saveProfile(profile);

    expect(apiRequest).toHaveBeenCalledTimes(1);
  });

  it("throws and stores nothing when the backend rejects the profile", async () => {
    apiRequest.mockRejectedValue(new ApiError(422, "VALIDATION_FAILED", "bad"));

    await expect(saveProfile(profile)).rejects.toMatchObject({ code: "VALIDATION_FAILED" });
    expect(store.has("devspace-mock-db")).toBe(false);
  });
});
