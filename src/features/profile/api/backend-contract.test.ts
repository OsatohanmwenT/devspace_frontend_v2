import { beforeEach, describe, expect, it, vi } from "vitest";
import examples from "~/contract/backend-examples.json";
import type { Profile } from "~/types/profile";
import { saveProfile } from "./profile-api";

// The backend's own synthetic onboarding example (integration pack, 20 Nov
// 2026). Fails if our request drifts from it.
const apiRequest = vi.fn();
vi.mock("~/lib/api/api-client", () => ({ apiRequest: (...args: unknown[]) => apiRequest(...args) }));

const keys = (value: object) => Object.keys(value).sort();
const store = new Map<string, string>();

beforeEach(() => {
  apiRequest.mockReset();
  store.clear();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  });
});

describe("onboarding contract", () => {
  it("sends the documented request shape", async () => {
    apiRequest.mockResolvedValue({ profile: examples.onboarding_put.profile, availability: { canonicalPathId: null } });

    await saveProfile(examples.onboarding_put.profile as Profile);

    const { body } = apiRequest.mock.calls[0][1];
    expect(keys(body)).toEqual(keys(examples.onboarding_put));
    expect(body.contractVersion).toBe(examples.onboarding_put.contractVersion);
    expect(keys(body.profile)).toEqual(keys(examples.onboarding_put.profile));
  });
});
