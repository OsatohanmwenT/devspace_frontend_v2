// Server-only. The browser never sees this origin; it calls /api/backend/*.
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

// Returns the backend origin from BACKEND_API_ORIGIN, or null when it is
// missing or unsafe (HTTPS is required except for a local backend).
export function getBackendOrigin(): string | null {
  const raw = process.env.BACKEND_API_ORIGIN;
  if (!raw) return null;

  try {
    const url = new URL(raw);
    const secure = url.protocol === "https:" || (url.protocol === "http:" && LOCAL_HOSTS.has(url.hostname));
    return secure ? url.origin : null;
  } catch {
    return null;
  }
}
