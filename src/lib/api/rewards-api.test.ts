import { beforeEach, describe, expect, it, vi } from "vitest";
import { getGemBalance, getRecentAwards } from "./rewards-api";

const apiRequest = vi.fn();
vi.mock("./api-client", () => ({ apiRequest: (...args: unknown[]) => apiRequest(...args) }));

beforeEach(() => {
  apiRequest.mockReset();
});

describe("rewards api", () => {
  it("only reads the balance and recent history", async () => {
    apiRequest.mockResolvedValue({});

    await getGemBalance();
    await getRecentAwards();

    expect(apiRequest.mock.calls).toEqual([["learners/me/rewards/balance"], ["learners/me/rewards/history?limit=10"]]);
  });
});
