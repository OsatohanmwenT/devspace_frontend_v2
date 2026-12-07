# Backend integration

How the frontend talks to the FastAPI backend (`davidx345/DEVSPACE_NEW`, `main`).
Contract source: the backend's integration pack of 20 Nov 2026 (OpenAPI,
`docs/browser-auth.md`, examples). The backend's own examples are kept in
`src/contract/backend-examples.json` and checked by contract tests.

## Shape

```
browser ──► /api/backend/*  (Next.js route handler, same origin)
              └─► BACKEND_API_ORIGIN/api/v1/*   (server-only env)
```

- `src/app/api/backend/[...path]/route.ts` is the only door. `lib/backend/allowlist.ts`
  lists the routes it will forward; reviewer, admin and worker routes are absent.
- It forwards `Cookie`, `Origin`, `X-CSRF-Token` and `Idempotency-Key`, never
  `Authorization`, keeps every `Set-Cookie`, does not follow redirects and logs
  nothing.
- Session cookies are `Secure`, so local development needs HTTPS: `pnpm dev:https`.
- `BACKEND_API_ORIGIN` must be HTTPS (or `http://localhost`). See `.env.example`.

## Code map

| Area | Where |
| --- | --- |
| Axios client, `ApiError`, CSRF token | `src/lib/api/api-client.ts`, `api-error.ts` |
| Session (`/auth/*`), gems (`/learners/me/rewards/*`) | `src/lib/api/session-api.ts`, `rewards-api.ts` |
| Query + session providers | `src/providers/query-provider.tsx`, `session-provider.tsx` |
| Onboarding / profile | `features/profile/api/profile-api.ts`, `features/onboarding/lib/draft.ts` |
| Backend lessons (`/lesson/[tileId]`) | `features/lesson/api/lesson-api.ts` (server calls), `lib/map-lesson.ts` (server lesson to the screen's `Lesson`) |
| What the player can render | `src/config/player.ts` (capabilities) |

## Rules

- Correctness, progress, completion and gems are decided by the server. The browser
  never grades, advances on its own or grants gems.
- Failures are shown honestly (sign in, unavailable, not found, try again). There is
  no mock fallback for backend data.
- Advertise only block and question types the player renders (`config/player.ts`);
  the backend answers 409 for anything more.
- Onboarding options and `buildProfile` are pinned to contract `frontend-6819cfb-v1`.
  Changing them needs a new version agreed with the backend first.

## System map: frontend area to backend module

The backend (`main` at `b366c6b`) exposes 56 routes, far more than the 20 in the
handoff's OpenAPI. `Integrated` means wired and tested here; the proxy allowlist
(`lib/backend/allowlist.ts`) must grow with each area.

| Frontend area (route / feature) | Backend module and routes | Status |
| --- | --- | --- |
| Sign in / sign up, account menu, settings sign-out | `browser_auth`: `/auth/login`, `callback`, `session`, `logout` | Integrated. Email link and social buttons have no backend support |
| Onboarding, welcome (`/onboarding`, `/welcome`) | `identity`: `GET/PUT /learners/me/onboarding` | Integrated. `availability` not used yet |
| Active path after onboarding | `identity`: `PUT /learners/me/profile` (`active_path_id`) | Integrated: `saveProfile` sets it from `availability.canonicalPathId`, with the name "Learner" until the learner sets one |
| Profile, settings (name, daily goal, timezone) | `identity`: `GET/PUT /learners/me/profile` | Not wired (profile page reads mocks) |
| Lesson player (`/lesson/[tileId]`) | `progress`, `delivery`, `grading`: `/progress/*`, `/tiles/*/lesson`, `/interactions/*/attempts` | Integrated on the original lesson screen for `choice` and the block types the backend serves. Reading steps are articles, graded steps are quiz questions. Wrong answers retry until right (the server never reveals the answer). XP and streak on the finish screen come from `GET /learners/me/home` before and after |
| Gems (account menu, lesson complete) | `rewards`: `/learners/me/rewards/balance`, `history` | Integrated |
| Paths (`/paths`, `/paths/[pathId]`) | `curriculum`: `GET /paths`, `/paths/{id}/curriculum` | Blocked: no region titles, no progress summary |
| Home (`/home`), header XP and streak, `/welcome` | `learning`: `GET /learners/me/home` | Integrated via `features/home/lib/map-home.ts`. Quests, course, badges, streak, XP and league come from the server; the "update" card is derived from them. XP, streak and gems appear only after the reward and learning-event workers run |
| Leaderboard, league, head-to-head (`/leaderboard`, `/leaderboard/head-to-head`) | `community`: `GET /leagues/current`, `POST /leagues/current/enroll`, `GET`/`POST /leagues/head-to-head`, `GET /leagues/current/competitors/{id}` | Integrated via `features/leaderboard/api/leaderboard-api.ts`. The first view joins the season once a lesson is finished (409 keeps the learner off the board). A rival is picked by the learner, never drawn. Intro flags stay on the device. `/leagues/lifetime` is not used yet (no screen), and `/league/[code]` invites are still mock |
| Private leagues | `community`: `/private-leagues/*` | Integrated: list, boards, create, join by code, rename, remove member, new invite code, leave. Chat and reports are not wired (the UI is hidden) and stay out of the BFF allowlist. |
| Devy assistant in lessons | `devy`: `/devy/conversations`, `/messages`, `/turns/{id}` | Not wired. Off unless `DEVY_ENABLED` and a model are configured |
| Practice / review | `learning`: `/review/sessions*`, `/learners/me/mastery` | No frontend screen yet |
| Devspace Pro (`/plans`, premium link) | `billing`: `/billing/plans`, `checkout`, `payments*`, `/learners/me/entitlements` | Plans screen not built. Needs payment provider (Korapay) keys |
| Custom paths, framework choice, path history | none | Stays mock |
| Reviewer queue | `grading`: `/reviews*` | Not a learner screen; never proxied |
| Mock lessons (Paths still link to mock lesson ids) | none | Those ids now show "not written yet" until Paths delivers backend tiles |

The profile API mirrors the server's profile into the mock store so mock-backed
screens keep working until they move.

## Running it locally with sign-in

The backend only signs in through OIDC over HTTPS, so local sign-in needs: a mock
OIDC provider (authorize, token and JWKS endpoints, RS256, PKCE) on HTTPS; a local CA
trusted by the browser and by the backend's HTTP client (it ignores env trust
settings, so add the CA to its certificate bundle); the backend with the `OIDC_*`
settings and `AUTH_*` pointing at that provider; and the frontend on
`https://localhost:3000` (`next dev --experimental-https` with the local certificate),
because the backend checks the exact HTTPS origin. Gems, XP and streak are credited by
workers: run `python -m devspace_api process-rewards` and `process-learning-events`
after a lesson. Published lessons need the backend's release approval; locally a
fixture script publishes them the way the backend's tests do.

## Waiting on the backend

- `courses[].upNextTitle` repeats the next lesson's title (the frontend hides it when equal).
- `learner.headline` and `learner.avatarUrl` are empty; `learner.name` is "" until a name is set, and onboarding never asks for one.
- The public lesson projection rejects `callout` blocks (only `prose`, `heading`, `up_next` and `data_table` pass).

0. Confirm the leaderboard, home, Devy and billing routes are intended for the frontend (they are not in the handoff's OpenAPI) and share their contracts.
1. Region and terrain titles in `GET /paths/{id}/curriculum`.
2. A path-level progress endpoint (today: one `GET /progress/{tile}` per lesson).
3. Synthetic published lessons and a local sign-in setup for testing.
4. A full sample lesson payload (`Lesson.payload` is untyped in OpenAPI).
5. Staging API origin, agreed frontend HTTPS origin and callback, test account.
6. Email-link sign-in endpoint and provider choice for `/auth/login` (the sign-in page has both).

Not built yet: question types other than `choice`, block types other than
`prose`, `heading`, `callout`, `up_next`, pending-answer polling, reward history screen.
