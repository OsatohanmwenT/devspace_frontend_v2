import { describe, expect, it } from "vitest";
import { mapHome, type BackendHome } from "./map-home";

const NOW = Date.parse("2026-12-06T12:00:00Z");

const raw: BackendHome = {
  learner: { name: "Ada", headline: "", avatarUrl: "" },
  stats: {
    xp: 40,
    dailyXp: 20,
    xpGoal: 50,
    streakDays: 0,
    streakAtRisk: false,
    longestStreak: 3,
    lastActiveDate: null,
    streakActivityDates: [],
    streakRestoreCredits: 0,
    earnedStreakMilestones: [3],
    lastStreakProtection: null,
    completedLessonsCount: 1,
  },
  quests: [{ id: "xp", label: "Earn 50 XP", current: 20, target: 50, done: false }],
  badges: [
    { days: 3, label: "Getting going", state: "earned", progress: 3 },
    { days: 7, label: "One week", state: "next", progress: 3 },
    { days: 14, label: "Two weeks", state: "locked", progress: 3 },
  ],
  courses: [
    {
      id: "data_analyst",
      title: "Data Analyst",
      isPrimary: true,
      percent: 50,
      regionTitle: "Spreadsheets",
      regionImage: null,
      emblem: null,
      regionPercent: 50,
      regionLessonsCompleted: 1,
      regionLessonsTotal: 2,
      nextLessonId: "spreadsheet_basics",
      nextLessonTitle: "Spreadsheet basics",
      upNextTitle: "Spreadsheet basics",
    },
  ],
  lessonDoneToday: false,
  practiceDoneToday: false,
  seasonCoins: 0,
  league: { enrolled: false },
};

describe("mapHome", () => {
  it("keeps the server's learner, stats, quests and course", () => {
    const home = mapHome(raw, NOW);

    expect(home.learner).toEqual({ name: "Ada", headline: "", avatarUrl: "avatars/you.svg" });
    expect(home.stats.xp).toBe(40);
    expect(home.quests).toEqual(raw.quests);
    expect(home.courses[0].nextLessonId).toBe("spreadsheet_basics");
  });

  it("hides an up-next title that repeats the next lesson", () => {
    expect(mapHome(raw, NOW).courses[0].upNextTitle).toBeNull();

    const other = { ...raw.courses[0], upNextTitle: "Formulas" };
    expect(mapHome({ ...raw, courses: [other] }, NOW).courses[0].upNextTitle).toBe("Formulas");
  });

  it("shows the latest earned badge and the next one, with progress as a fraction", () => {
    const badges = mapHome(raw, NOW).badges;

    expect(badges.map((badge) => badge.days)).toEqual([3, 7]);
    expect(badges[1]).toMatchObject({ state: "next", progress: 3 / 7 });
  });

  it("shows a locked league until the learner is enrolled", () => {
    expect(mapHome(raw, NOW).league).toMatchObject({ unlocked: false, rank: null, neighbors: [] });
  });

  it("works out rank, gap to promotion and time left for an enrolled learner", () => {
    const standings = [
      { id: "a", name: "A", role: "", score: 90, rank: 1, isCurrentUser: false },
      { id: "b", name: "B", role: "", score: 60, rank: 2, isCurrentUser: false },
      { id: "me", name: "Learner", role: "", score: 30, rank: 3, isCurrentUser: true },
    ];
    const league = mapHome(
      {
        ...raw,
        seasonCoins: 30,
        league: {
          enrolled: true,
          season_end: "2026-12-08T14:30:00Z",
          league: { name: "Bronze League", color: "#d98a52", promoteCount: 2 },
          standings,
        },
      },
      NOW,
    ).league;

    expect(league).toMatchObject({ unlocked: true, rank: 3, inPromotionZone: false, coinsToPromotion: 30, seasonTimeLeft: "2d left" });
    expect(league.neighbors.map((entry) => entry.id)).toEqual(["b", "me"]);
  });

  it.each([
    ["a finished path", { courses: [{ ...raw.courses[0], nextLessonId: null }] }, "path-complete"],
    ["a streak at risk", { stats: { ...raw.stats, streakDays: 4, streakAtRisk: true } }, "streak-risk"],
    ["a running streak", { stats: { ...raw.stats, streakDays: 4 } }, "streak"],
    ["a new learner", {}, "welcome"],
  ])("picks the %s update", (_name, change, kind) => {
    expect(mapHome({ ...raw, ...change }, NOW).update.kind).toBe(kind);
  });
});
