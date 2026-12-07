import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isAllowed } from "./allowlist";
import { forwardToBackend } from "./forward-request";

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubEnv("BACKEND_API_ORIGIN", "https://api.example.test");
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("isAllowed", () => {
  it("allows the documented learner routes", () => {
    expect(isAllowed("GET", ["auth", "session"])).toBe(true);
    expect(isAllowed("POST", ["auth", "logout"])).toBe(true);
    expect(isAllowed("PUT", ["learners", "me", "onboarding"])).toBe(true);
    expect(isAllowed("GET", ["tiles", "t1", "versions", "v1", "assets", "hash", "tile.b1"])).toBe(true);
  });

  it("allows the league routes the app uses, not league chat or moderation", () => {
    expect(isAllowed("GET", ["leagues", "current"])).toBe(true);
    expect(isAllowed("GET", ["leagues", "current", "competitors", "u1"])).toBe(true);
    expect(isAllowed("GET", ["leagues", "head-to-head"])).toBe(true);
    expect(isAllowed("POST", ["leagues", "current", "enroll"])).toBe(true);
    expect(isAllowed("POST", ["leagues", "head-to-head"])).toBe(true);
    expect(isAllowed("PUT", ["leagues", "current"])).toBe(false);
    expect(isAllowed("GET", ["private-leagues"])).toBe(true);
    expect(isAllowed("POST", ["private-leagues", "join"])).toBe(true);
    expect(isAllowed("POST", ["private-leagues", "g1", "members", "u1", "remove"])).toBe(true);
    expect(isAllowed("PUT", ["private-leagues", "g1"])).toBe(true);
    expect(isAllowed("GET", ["private-leagues", "g1", "messages"])).toBe(false);
    expect(isAllowed("POST", ["private-leagues", "g1", "messages"])).toBe(false);
    expect(isAllowed("GET", ["private-leagues", "g1", "reports"])).toBe(false);
  });

  it("rejects reviewer routes, wrong methods and unsafe segments", () => {
    expect(isAllowed("GET", ["reviews"])).toBe(false);
    expect(isAllowed("POST", ["reviews", "a1"])).toBe(false);
    expect(isAllowed("DELETE", ["auth", "session"])).toBe(false);
    expect(isAllowed("PUT", ["auth", "logout"])).toBe(false);
    expect(isAllowed("GET", ["progress", ".."])).toBe(false);
    expect(isAllowed("GET", ["progress", "a/b"])).toBe(false);
    expect(isAllowed("GET", ["paths", "x", "curriculum", "extra"])).toBe(false);
  });
});

describe("forwardToBackend", () => {
  it("forwards only the needed headers, query and body to /api/v1", async () => {
    fetchMock.mockResolvedValue(new Response("{}", { status: 200, headers: { "content-type": "application/json" } }));
    const request = new Request("https://app.example.test/api/backend/interactions/ix1/attempts?x=1", {
      method: "POST",
      headers: {
        cookie: "__Host-devspace_session=abc",
        origin: "https://app.example.test",
        "x-csrf-token": "csrf",
        "idempotency-key": "key",
        "content-type": "application/json",
        authorization: "Bearer stolen",
        "x-user-id": "someone-else",
      },
      body: '{"a":1}',
    });

    await forwardToBackend(request, ["interactions", "ix1", "attempts"]);

    const [url, init] = fetchMock.mock.calls[0];
    const sent = init.headers as Headers;
    expect(String(url)).toBe("https://api.example.test/api/v1/interactions/ix1/attempts?x=1");
    expect(init.redirect).toBe("manual");
    expect(sent.get("cookie")).toBe("__Host-devspace_session=abc");
    expect(sent.get("origin")).toBe("https://app.example.test");
    expect(sent.get("x-csrf-token")).toBe("csrf");
    expect(sent.get("idempotency-key")).toBe("key");
    expect(sent.has("authorization")).toBe(false);
    expect(sent.has("x-user-id")).toBe(false);
    expect(new TextDecoder().decode(init.body)).toBe('{"a":1}');
  });

  it("hands redirects back and keeps every Set-Cookie header", async () => {
    const upstream = new Headers({ location: "/onboarding" });
    upstream.append("set-cookie", "__Host-devspace_session=abc; Secure; HttpOnly; Path=/");
    upstream.append("set-cookie", "__Host-devspace_oidc=; Max-Age=0; Secure; HttpOnly; Path=/");
    fetchMock.mockResolvedValue(new Response(null, { status: 302, headers: upstream }));

    const response = await forwardToBackend(new Request("https://app.example.test/api/backend/auth/callback?code=c&state=s"), [
      "auth",
      "callback",
    ]);

    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe("/onboarding");
    expect(response.headers.getSetCookie()).toHaveLength(2);
  });

  it("answers 404 for routes outside the allowlist without calling the backend", async () => {
    const response = await forwardToBackend(new Request("https://app.example.test/api/backend/reviews"), ["reviews"]);

    expect(response.status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("answers 503 when the backend is not configured or unreachable", async () => {
    fetchMock.mockRejectedValue(new Error("down"));
    const request = () => new Request("https://app.example.test/api/backend/auth/session");

    const unreachable = await forwardToBackend(request(), ["auth", "session"]);
    expect(unreachable.status).toBe(503);
    expect((await unreachable.json()).error.code).toBe("BACKEND_UNAVAILABLE");

    vi.stubEnv("BACKEND_API_ORIGIN", "http://api.example.test");
    const unsafe = await forwardToBackend(request(), ["auth", "session"]);
    expect((await unsafe.json()).error.code).toBe("BACKEND_NOT_CONFIGURED");
  });
});
