import { AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";
import { afterEach, describe, expect, it } from "vitest";
import { apiClient, apiRequest, setCsrfToken } from "./api-client";
import { ApiError } from "./api-error";

type Adapter = (config: InternalAxiosRequestConfig) => Promise<AxiosResponse>;
const reply = (config: InternalAxiosRequestConfig, status: number, data: unknown): AxiosResponse => ({
  data,
  status,
  statusText: "",
  headers: {},
  config,
});
const useAdapter = (adapter: Adapter) => {
  apiClient.defaults.adapter = adapter;
};

afterEach(() => setCsrfToken(null));

describe("apiRequest", () => {
  it("sends the CSRF token on mutations only", async () => {
    const seen: InternalAxiosRequestConfig[] = [];
    useAdapter(async (config) => {
      seen.push(config);
      return reply(config, 200, {});
    });
    setCsrfToken("csrf");

    await apiRequest("learners/me");
    await apiRequest("learners/me/profile", { method: "PUT", body: { a: 1 } });

    expect(seen[0].headers.has("x-csrf-token")).toBe(false);
    expect(seen[1].url).toBe("learners/me/profile");
    expect(seen[1].baseURL).toBe("/api/backend");
    expect(seen[1].headers.get("x-csrf-token")).toBe("csrf");
    expect(seen[1].data).toBe('{"a":1}');
  });

  it("turns the backend error envelope into an ApiError", async () => {
    useAdapter(async (config) => {
      const response = reply(config, 404, { error: { code: "ONBOARDING_NOT_FOUND", message: "None", request_id: "r1" } });
      throw new AxiosError("failed", "ERR_BAD_REQUEST", config, null, response);
    });

    await expect(apiRequest("learners/me/onboarding")).rejects.toMatchObject({
      status: 404,
      code: "ONBOARDING_NOT_FOUND",
      requestId: "r1",
    });
  });

  it("reports an unreachable server as NETWORK_ERROR", async () => {
    useAdapter(async (config) => {
      throw new AxiosError("Network Error", "ERR_NETWORK", config);
    });

    const error = await apiRequest("auth/session").catch((caught) => caught);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 0, code: "NETWORK_ERROR" });
  });

  it("resolves an empty successful body to undefined", async () => {
    useAdapter(async (config) => reply(config, 204, ""));

    await expect(apiRequest("auth/logout", { method: "POST" })).resolves.toBeUndefined();
  });
});
