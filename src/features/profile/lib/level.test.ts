import { describe, expect, it } from "vitest";
import { getLevel } from "./level";

describe("getLevel", () => {
  it("starts everyone on level 1", () => {
    expect(getLevel(0)).toMatchObject({ level: 1, next: 50, percent: 0, remaining: 50 });
  });

  it("moves up on the threshold and measures progress within the level", () => {
    expect(getLevel(50)).toMatchObject({ level: 2, percent: 0 });
    expect(getLevel(100)).toMatchObject({ level: 2, percent: 50, remaining: 50 });
  });

  it("tops out at the last level", () => {
    expect(getLevel(9000)).toMatchObject({ level: 9, next: null, percent: 100, remaining: 0 });
  });
});
