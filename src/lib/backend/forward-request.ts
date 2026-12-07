import { getBackendOrigin } from "~/config/backend";
import { isAllowed } from "./allowlist";

// Request headers the backend needs. Authorization is never forwarded: the
// browser holds a cookie session, not tokens, and identity headers are never
// accepted from the client.
const FORWARDED_REQUEST_HEADERS = ["accept", "content-type", "cookie", "idempotency-key", "origin", "x-csrf-token"];
const FORWARDED_RESPONSE_HEADERS = ["cache-control", "content-type", "location", "retry-after", "x-request-id"];
const TIMEOUT_MS = 15_000;

function errorResponse(status: number, code: string, message: string) {
  return Response.json({ error: { code, message, request_id: null } }, { status, headers: { "cache-control": "no-store" } });
}

// Forwards an allowlisted browser request to the backend's /api/v1. Redirects
// are handed back to the browser, and every Set-Cookie header is kept separate.
// Headers, cookies and bodies are never logged.
export async function forwardToBackend(request: Request, segments: string[]): Promise<Response> {
  if (!isAllowed(request.method, segments)) return errorResponse(404, "NOT_FOUND", "Unknown route.");

  const origin = getBackendOrigin();
  if (!origin) return errorResponse(503, "BACKEND_NOT_CONFIGURED", "The backend is not configured.");

  const target = new URL(`/api/v1/${segments.map(encodeURIComponent).join("/")}`, origin);
  target.search = new URL(request.url).search;

  const headers = new Headers();
  for (const name of FORWARDED_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  try {
    const upstream = await fetch(target, {
      method: request.method,
      headers,
      body: request.method === "GET" ? undefined : await request.arrayBuffer(),
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    const response = new Headers();
    for (const name of FORWARDED_RESPONSE_HEADERS) {
      const value = upstream.headers.get(name);
      if (value) response.set(name, value);
    }
    for (const cookie of upstream.headers.getSetCookie()) response.append("set-cookie", cookie);

    return new Response(upstream.status === 204 || upstream.status === 304 || upstream.status < 200 ? null : upstream.body, {
      status: upstream.status,
      headers: response,
    });
  } catch {
    return errorResponse(503, "BACKEND_UNAVAILABLE", "The backend could not be reached.");
  }
}
