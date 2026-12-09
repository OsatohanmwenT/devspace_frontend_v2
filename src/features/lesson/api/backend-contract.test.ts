import { beforeEach, describe, expect, it, vi } from "vitest";
import { CAPABILITIES_QUERY } from "~/config/player";
import examples from "~/contract/backend-examples.json";
import type { Session } from "~/lib/api/session-api";
import type { Progress } from "../backend-types";
import { getLesson } from "./lesson-api";

// The backend's own synthetic examples (integration pack, 20 Nov 2026). These
// tests fail if our requests or types drift from them.
const apiRequest = vi.fn();
vi.mock("~/lib/api/api-client", () => ({ apiRequest: (...args: unknown[]) => apiRequest(...args) }));

const keys = (value: object) => Object.keys(value).sort();

beforeEach(() => {
  apiRequest.mockReset();
});

describe("lesson contract", () => {
  it("sends attempts and step acknowledgements in the documented shape", async () => {
    const pin: Progress = examples.progress_response;
    const payload = {
      title: "Example",
      steps: [
        {
          step_id: "s1",
          required: true,
          title: "Check",
          blocks: [],
          interaction: { type: "choice", interaction_id: "interaction_example", public: { prompt: "?", selection: "single", options: [{ option_id: "option_a", text: "A" }] } },
        },
      ],
    };
    apiRequest.mockResolvedValueOnce(pin).mockResolvedValueOnce({ payload }).mockResolvedValueOnce({});
    const { play } = (await getLesson(pin.tile_id))!;

    apiRequest.mockResolvedValueOnce({ attempt_id: examples.pending_attempt_response.attempt_id, correct: true }).mockResolvedValueOnce(pin);
    await play.grade("s1", 0);
    await play.completeStep("s1");

    const attempt = apiRequest.mock.calls[3][1];
    expect(keys(attempt.body)).toEqual(keys(examples.attempt_post_by_interaction_type.choice));
    expect(attempt.body.submission).toEqual(examples.attempt_post_by_interaction_type.choice.submission);
    const acknowledgement = apiRequest.mock.calls[4][1];
    expect(keys(acknowledgement.body)).toEqual(keys(examples.step_acknowledgement_post));
    expect(acknowledgement.body.attempts).toEqual({ interaction_example: examples.pending_attempt_response.attempt_id });
  });

  it("has response types that match the documented responses", () => {
    // Compile-time: these fail typechecking if our types diverge.
    const progress: Progress = examples.progress_response;
    const anonymous: Session = examples.anonymous_session_response;

    expect(keys(progress)).toEqual(["completed_at", "content_hash", "next_step", "tile_id", "tile_version_id"]);
    expect(keys(anonymous)).toEqual(["authenticated", "csrf_token", "expires_at", "identity"]);
  });

  it("offers no capability the backend does not know", () => {
    const offered = JSON.parse(decodeURIComponent(CAPABILITIES_QUERY));
    const supported = examples.capabilities_complete_supported_set_only_advertise_implemented_features;

    for (const name of ["packs", "block_types", "interaction_types", "runtimes"] as const) {
      expect(supported[name]).toEqual(expect.arrayContaining(offered[name]));
    }
  });
});
