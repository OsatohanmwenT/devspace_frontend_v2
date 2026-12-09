import { describe, expect, it } from "vitest";
import { nextAttemptKey } from "./attempt-key";

describe("nextAttemptKey", () => {
  it("starts with a fresh key", () => {
    expect(nextAttemptKey(null, ["a"]).key).toBeTruthy();
  });

  it("keeps the key for the same answer, whatever the order", () => {
    const first = nextAttemptKey(null, ["a", "b"]);

    expect(nextAttemptKey(first, ["b", "a"])).toBe(first);
  });

  it("issues a new key when the answer changes", () => {
    const first = nextAttemptKey(null, ["a"]);

    expect(nextAttemptKey(first, ["b"]).key).not.toBe(first.key);
  });
});
