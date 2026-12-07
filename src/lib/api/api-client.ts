import axios, { isAxiosError } from "axios";
import { ApiError } from "./api-error";

export const apiClient = axios.create({ baseURL: "/api/backend" });

type Options = { method?: "GET" | "POST" | "PUT"; body?: unknown; headers?: Record<string, string>; signal?: AbortSignal };

// The anti-CSRF token from GET /auth/session, sent with every mutation.
let csrfToken: string | null = null;
export const setCsrfToken = (token: string | null) => {
  csrfToken = token;
};

// Calls the same-origin backend proxy. Resolves to the parsed JSON body and
// throws an ApiError for any non-2xx answer or network failure.
export async function apiRequest<T>(path: string, { method = "GET", body, headers, signal }: Options = {}): Promise<T> {
  try {
    const { data } = await apiClient.request<T>({
      url: path,
      method,
      data: body,
      signal,
      headers: method !== "GET" && csrfToken ? { ...headers, "x-csrf-token": csrfToken } : headers,
    });
    // An empty body (such as 204) comes back as "".
    return (data === "" ? undefined : data) as T;
  } catch (error) {
    if (!isAxiosError(error) || axios.isCancel(error)) throw error;

    const { response } = error;
    if (!response) throw new ApiError(0, "NETWORK_ERROR", "The server could not be reached.");

    const detail = response.data?.error;
    throw new ApiError(
      response.status,
      detail?.code ?? "UNKNOWN_ERROR",
      detail?.message ?? "Something went wrong.",
      detail?.request_id ?? null,
    );
  }
}
