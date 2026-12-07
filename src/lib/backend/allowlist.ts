// The only backend routes the browser may reach. Reviewer, admin and worker
// routes are deliberately absent. `*` matches one safe path segment.
const ROUTES: Record<string, string[]> = {
  GET: [
    "auth/login",
    "auth/callback",
    "auth/session",
    "learners/me",
    "learners/me/profile",
    "learners/me/onboarding",
    "learners/me/home",
    "learners/me/rewards/balance",
    "learners/me/rewards/history",
    "paths",
    "paths/*/curriculum",
    "progress/*",
    "tiles/*/lesson",
    "tiles/*/versions/*/assets/*/*",
    "attempts/*",
    "leagues/current",
    "leagues/current/competitors/*",
    "leagues/head-to-head",
    "private-leagues",
    "private-leagues/*",
  ],
  POST: [
    "auth/logout",
    "progress/*/start",
    "progress/*/steps/*",
    "interactions/*/attempts",
    "leagues/current/enroll",
    "leagues/head-to-head",
    "private-leagues",
    "private-leagues/join",
    "private-leagues/*/leave",
    "private-leagues/*/members/*/remove",
    "private-leagues/*/invite",
  ],
  PUT: ["learners/me/profile", "learners/me/onboarding", "private-leagues/*"],
};

const SAFE_SEGMENT = /^[A-Za-z0-9_.-]+$/;
const isSafeSegment = (segment: string) => SAFE_SEGMENT.test(segment) && segment !== "." && segment !== "..";

export function isAllowed(method: string, segments: string[]): boolean {
  if (!segments.every(isSafeSegment)) return false;

  return (ROUTES[method] ?? []).some((route) => {
    const parts = route.split("/");
    return parts.length === segments.length && parts.every((part, index) => part === "*" || part === segments[index]);
  });
}
