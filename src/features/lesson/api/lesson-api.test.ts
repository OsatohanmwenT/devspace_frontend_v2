import { beforeEach, describe, expect, it, vi } from "vitest";
import { CAPABILITIES_QUERY } from "~/config/player";
import { ApiError } from "~/lib/api/api-error";
import type { Progress, StepLesson } from "../backend-types";
import { pathShelves } from "~/mocks/paths/get-path";
import { derivePathProgress } from "~/mocks/paths/derive-path-progress";
import { getLesson } from "./lesson-api";

const apiRequest = vi.fn();
vi.mock("~/lib/api/api-client", () => ({ apiRequest: (...args: unknown[]) => apiRequest(...args) }));

const progress: Progress = { tile_id: "tile.1", tile_version_id: "ver-1", content_hash: "abc", next_step: 0, completed_at: null };
const payload: StepLesson = {
  title: "Intro",
  steps: [
    { step_id: "read", required: true, title: "Read", blocks: [{ type: "prose", text: "Hello" }] },
    {
      step_id: "check",
      required: true,
      title: "Check",
      blocks: [],
      interaction: { type: "choice", interaction_id: "ix1", public: { prompt: "Pick", selection: "single", options: [{ option_id: "a", text: "A" }, { option_id: "b", text: "B" }] } },
    },
    {
      step_id: "sort",
      required: true,
      title: "Sort",
      blocks: [],
      interaction: {
        type: "classify",
        interaction_id: "ix2",
        public: { prompt: "Sort", items: [{ item_id: "i1", text: "One" }, { item_id: "i2", text: "Two" }], buckets: [{ bucket_id: "yes", label: "Yes" }, { bucket_id: "no", label: "No" }] },
      },
    },
    {
      step_id: "formula",
      required: true,
      title: "Formula",
      blocks: [],
      interaction: { type: "formula_entry", interaction_id: "ix3", public: { prompt: "Add", asset_ref: { asset_id: "ds" }, target_cell: "C1" } },
    },
  ],
};
const standing = (xp: number, streakDays = 0) => ({ stats: { xp, streakDays, streakActivityDates: [] }, quests: [] });

// Opens the lesson with the server answering each request in order.
async function open(start: Progress = progress, before = standing(10)) {
  apiRequest.mockResolvedValueOnce(start).mockResolvedValueOnce({ payload }).mockResolvedValueOnce(before);
  const playable = await getLesson("tile.1");
  apiRequest.mockClear();
  return playable!;
}

beforeEach(() => {
  apiRequest.mockReset();
});

describe("capabilities", () => {
  it("offers only what the player renders, serialized once and URL-encoded", () => {
    const offered = JSON.parse(decodeURIComponent(CAPABILITIES_QUERY));

    expect(offered.block_types).toContain("data_table");
    expect(offered.interaction_types).toEqual(["choice", "classify", "ordering", "table_select", "find_issues", "formula_entry", "external_proof"]);
    expect(CAPABILITIES_QUERY).not.toMatch(/[{}"]/);
  });
});

describe("getLesson", () => {
  it("starts progress, then fetches the exact version the server pinned", async () => {
    apiRequest.mockResolvedValueOnce(progress).mockResolvedValueOnce({ payload }).mockResolvedValueOnce(standing(10));

    const playable = await getLesson("tile.1");

    expect(apiRequest).toHaveBeenNthCalledWith(1, "progress/tile.1/start", { method: "POST" });
    expect(apiRequest).toHaveBeenNthCalledWith(2, `tiles/tile.1/lesson?tile_version_id=ver-1&capabilities=${CAPABILITIES_QUERY}`);
    expect(playable?.lesson.title).toBe("Intro");
    expect(playable?.resumeStepId).toBe("read");
  });

  it("resumes at the step the server says is next", async () => {
    const playable = await open({ ...progress, next_step: 1 });

    expect(playable.resumeStepId).toBe("check");
  });

  it("is null for a lesson that is not published or not playable", async () => {
    apiRequest.mockRejectedValueOnce(new ApiError(404, "NOT_FOUND", "missing"));
    expect(await getLesson("tile.1")).toBeNull();

    apiRequest.mockRejectedValueOnce(new ApiError(409, "UNSUPPORTED_CAPABILITIES", "no"));
    expect(await getLesson("tile.1")).toBeNull();
  });

  it("does not fetch the lesson when starting fails", async () => {
    apiRequest.mockImplementation(async () => {
      throw new Error("offline");
    });

    await expect(getLesson("tile.1")).rejects.toThrow("offline");
    expect(apiRequest).toHaveBeenCalledTimes(1);
  });
});

describe("grade", () => {
  it("sends the chosen option's id with the pin and an idempotency key", async () => {
    const { play } = await open();
    apiRequest.mockResolvedValue({ attempt_id: "att1", correct: false });

    expect(await play.grade("check", 1)).toBe(false);
    expect(apiRequest).toHaveBeenCalledWith("interactions/ix1/attempts", {
      method: "POST",
      headers: { "idempotency-key": expect.any(String) },
      body: { tile_version_id: "ver-1", content_hash: "abc", submission: { selected: ["b"] } },
    });
  });

  it("sends a sort as each item's bucket", async () => {
    const { play } = await open();
    apiRequest.mockResolvedValue({ attempt_id: "att2", correct: true });

    expect(await play.grade("sort", [1, 0])).toBe(true);
    expect(apiRequest.mock.calls[0][1].body.submission).toEqual({ assignments: { i1: "no", i2: "yes" } });
  });

  it("reuses the key for the same answer and changes it for another", async () => {
    const { play } = await open();
    apiRequest.mockResolvedValue({ attempt_id: "att1", correct: false });

    await play.grade("check", 0);
    await play.grade("check", 0);
    await play.grade("check", 1);

    const keys = apiRequest.mock.calls.map((call) => call[1].headers["idempotency-key"]);
    expect(keys[0]).toBe(keys[1]);
    expect(keys[2]).not.toBe(keys[0]);
  });

  it("throws when the server could not grade the answer", async () => {
    const { play } = await open();
    apiRequest.mockResolvedValue({ attempt_id: "att1", correct: null, status: "failed" });

    await expect(play.grade("check", 0)).rejects.toThrow();
  });

  it("waits for a formula to be worked out", async () => {
    vi.useFakeTimers();
    const { play } = await open();
    apiRequest.mockResolvedValueOnce({ attempt_id: "att3", correct: null, status: "pending" }).mockResolvedValueOnce({ attempt_id: "att3", correct: true });

    const grading = play.grade("formula", "=A1+B1");
    await vi.advanceTimersByTimeAsync(1500);

    expect(await grading).toBe(true);
    expect(apiRequest.mock.calls[0][1].body.submission).toEqual({ formula: "=A1+B1" });
    expect(apiRequest).toHaveBeenLastCalledWith("attempts/att3");
    vi.useRealTimers();
  });

  it("says null while work is still waiting for a grade", async () => {
    const { play } = await open();
    apiRequest.mockResolvedValue({ attempt_id: "att1", correct: null, status: "pending" });

    expect(await play.grade("check", 0)).toBeNull();
  });
});

describe("completeStep", () => {
  it("records a reading step with no attempts", async () => {
    const { play } = await open();
    apiRequest.mockResolvedValue({ ...progress, next_step: 1 });

    await play.completeStep("read");

    expect(apiRequest).toHaveBeenCalledWith("progress/tile.1/steps/read", {
      method: "POST",
      body: { tile_version_id: "ver-1", content_hash: "abc", attempts: {} },
    });
  });

  it("passes the graded attempt keyed by interaction id", async () => {
    const { play } = await open();
    apiRequest.mockResolvedValueOnce({ attempt_id: "att1", correct: true }).mockResolvedValueOnce(progress);

    await play.grade("check", 0);
    await play.completeStep("check");

    expect(apiRequest.mock.calls[1][1].body.attempts).toEqual({ ix1: "att1" });
  });

  it("does not send a step twice, nor one the server already has", async () => {
    const { play } = await open({ ...progress, next_step: 1 });
    apiRequest.mockResolvedValue(progress);

    await play.completeStep("read");
    await play.completeStep("check");
    await play.completeStep("check");

    expect(apiRequest).toHaveBeenCalledTimes(1);
  });
});

describe("finish", () => {
  it("builds the reward from what the server now says the learner has", async () => {
    const { play } = await open();
    apiRequest.mockResolvedValue(standing(35, 1));

    expect(await play.finish()).toEqual({ xpEarned: 25, streak: { before: 0, after: 1, dates: [] }, quests: null });
  });

  it("pays nothing for a replay and does not look", async () => {
    const { play } = await open({ ...progress, completed_at: "2026-12-01T00:00:00Z" });

    expect(await play.finish()).toEqual({ xpEarned: 0, streak: null, quests: null });
    expect(apiRequest).not.toHaveBeenCalled();
  });

  it("gives up quietly if the reward never shows", async () => {
    vi.useFakeTimers();
    const { play } = await open();
    apiRequest.mockResolvedValue(standing(10));

    const reward = play.finish();
    await vi.runAllTimersAsync();

    expect(await reward).toEqual({ xpEarned: 0, streak: null, quests: null });
    vi.useRealTimers();
  });
});

it("keeps lessons available across all regions", () => {
  for (const path of pathShelves) {
    const progress = derivePathProgress(path);
    for (const region of progress.regions) {
      for (const lesson of region.lessons) expect(["completed", "current", "available"]).toContain(lesson.derivedState);
    }
  }
});