import { getLeague } from "~/config/leagues";
import type { Badge, HomeCourse, HomeData, HomeLeague, HomeUpdate, Quest, StandingEntry } from "~/types/home";
import type { ProgressSummary } from "~/types/progress";

// What GET /learners/me/home returns. Only the fields Home uses are listed.
type BackendStanding = { id: string; name: string; role: string; score: number; rank: number; isCurrentUser: boolean };
type BackendLeague =
  | { enrolled: false }
  | {
      enrolled: true;
      season_end: string;
      league: { name: string; color: string; promoteCount: number };
      standings: BackendStanding[];
    };

export type BackendHome = {
  learner: { name: string; headline: string; avatarUrl: string };
  stats: Omit<ProgressSummary, "lastStreakProtection"> & { completedLessonsCount: number; lastStreakProtection: null };
  quests: Quest[];
  badges: { days: number; label: string; state: Badge["state"]; progress: number }[];
  courses: HomeCourse[];
  lessonDoneToday: boolean;
  practiceDoneToday: boolean;
  seasonCoins: number;
  league: BackendLeague;
};

const DEFAULT_AVATAR = "avatars/you.svg";
const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;

function timeLeft(end: string, now: number): string {
  const remaining = Math.max(0, new Date(end).getTime() - now);
  const days = Math.floor(remaining / DAY_MS);
  const hours = Math.floor((remaining % DAY_MS) / HOUR_MS);
  const minutes = Math.floor((remaining % HOUR_MS) / 60_000);
  if (days > 0) return `${days}d left`;
  return hours > 0 ? `${hours}h ${minutes}m left` : `${minutes}m left`;
}

// Two slots: the latest earned badge, then the next to aim for. The server sends
// progress as a day count; the cards want a 0 to 1 fraction.
function pickBadges(badges: BackendHome["badges"]): Badge[] {
  const earned = badges.filter((badge) => badge.state === "earned");
  const rest = badges.filter((badge) => badge.state !== "earned");
  const shownEarned = earned.slice(-(rest.length ? 1 : 2));
  return [...shownEarned, ...rest.slice(0, 2 - shownEarned.length)].map((badge) => ({
    ...badge,
    progress: Math.min(1, badge.progress / badge.days),
  }));
}

function mapLeague(raw: BackendLeague, seasonCoins: number, now: number): HomeLeague {
  if (!raw.enrolled) {
    const fallback = getLeague(0);
    return {
      name: fallback.name,
      color: fallback.color,
      unlocked: false,
      rank: null,
      seasonCoins,
      promoteCount: 0,
      inPromotionZone: false,
      coinsToPromotion: 0,
      seasonTimeLeft: "",
      neighbors: [],
      neighborsWide: [],
      rankDelta: null,
    };
  }
  const standings: StandingEntry[] = raw.standings.map(({ id, name, role, rank, score, isCurrentUser }) => ({
    id,
    name,
    role: role || undefined,
    rank,
    score,
    isCurrentUser,
  }));
  const index = Math.max(
    0,
    standings.findIndex((entry) => entry.isCurrentUser),
  );
  const { promoteCount } = raw.league;
  const inPromotionZone = index < promoteCount;
  return {
    name: raw.league.name,
    color: raw.league.color,
    unlocked: true,
    rank: standings[index]?.rank ?? null,
    seasonCoins,
    promoteCount,
    inPromotionZone,
    coinsToPromotion: inPromotionZone || !standings[promoteCount - 1] ? 0 : standings[promoteCount - 1].score - standings[index].score,
    seasonTimeLeft: timeLeft(raw.season_end, now),
    neighbors: standings.slice(Math.max(0, index - 1), index + 2),
    neighborsWide: standings.slice(Math.max(0, index - 2), index + 2),
    rankDelta: null,
  };
}

// The one signal that matters most now, worked out from what the server sent.
function buildUpdate(course: HomeCourse | undefined, stats: BackendHome["stats"]): HomeUpdate {
  if (course && !course.nextLessonId) {
    return { kind: "path-complete", title: `You've finished ${course.title}`, body: "Explore Paths to pick what's next.", cta: "See what’s next" };
  }
  if (stats.streakAtRisk) {
    return { kind: "streak-risk", title: `${stats.streakDays}-day streak`, body: "One more lesson today keeps it alive.", cta: "Keep it going" };
  }
  if (stats.streakDays > 0) {
    return { kind: "streak", title: `${stats.streakDays}-day streak`, body: "Keep it going with today’s lesson.", cta: "Continue lesson" };
  }
  return {
    kind: "welcome",
    title: "Welcome back",
    body: course?.nextLessonTitle
      ? `Next up on ${course.title} is ${course.nextLessonTitle}. A single lesson is enough to join this season’s league.`
      : "You’re set up. Open Paths to pick where to go next.",
    cta: course ? "Continue lesson" : "Explore Paths",
  };
}

export function mapHome(raw: BackendHome, now = Date.now()): HomeData {
  return {
    // The server sends no avatar yet, so use the default one.
    learner: { ...raw.learner, avatarUrl: raw.learner.avatarUrl || DEFAULT_AVATAR },
    stats: raw.stats,
    quests: raw.quests,
    badges: pickBadges(raw.badges),
    // The server's "up next" is currently the same lesson as "next", so show it
    // only when it is a different one.
    courses: raw.courses.map((course) => ({
      ...course,
      upNextTitle: course.upNextTitle === course.nextLessonTitle ? null : course.upNextTitle,
    })),
    league: mapLeague(raw.league, raw.seasonCoins, now),
    update: buildUpdate(raw.courses[0], raw.stats),
    lessonDoneToday: raw.lessonDoneToday,
    practiceDoneToday: raw.practiceDoneToday,
  };
}
