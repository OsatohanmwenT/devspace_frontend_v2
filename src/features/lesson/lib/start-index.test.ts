import { describe, expect, it } from "vitest";
import type { Progress, Step } from "../backend-types";
import { startIndex } from "./start-index";

const step = (id: string, required: boolean): Step => ({ step_id: id, required, title: id, blocks: [] });
const progress = (next_step: number, completed_at: string | null = null): Progress => ({
  tile_id: "t",
  tile_version_id: "v",
  content_hash: "h",
  next_step,
  completed_at,
});

// next_step counts required steps only: s1(req) s2(optional) s3(req) s4(req)
const steps = [step("s1", true), step("s2", false), step("s3", true), step("s4", true)];

describe("startIndex", () => {
  it("starts at the first step for a new learner", () => {
    expect(startIndex(steps, progress(0))).toBe(0);
  });

  it("skips optional steps when counting required ones", () => {
    expect(startIndex(steps, progress(1))).toBe(2);
    expect(startIndex(steps, progress(2))).toBe(3);
  });

  it("starts over when the lesson is complete or the position is out of range", () => {
    expect(startIndex(steps, progress(3, "2026-11-20T00:00:00Z"))).toBe(0);
    expect(startIndex(steps, progress(9))).toBe(0);
  });
});
