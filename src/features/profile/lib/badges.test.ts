import { describe, expect, it } from "vitest";
import { getBadges, getFeaturedBadges, getNextBadge, toggleFeaturedBadge, type BadgeStats } from "./badges";

const NEW_LEARNER: BadgeStats = {
  streakDays: 0,
  longestStreak: 0,
  earnedStreakMilestones: [],
  lessonsCompleted: 0,
  milestonesPassed: 0,
  regionsCompleted: 0,
  practiceSessions: 0,
  xp: 0,
  highestLeagueIndex: 0,
  seasonRewards: 0,
  profileComplete: false,
  linkCount: 0,
};

const earnedIds = (stats: Partial<BadgeStats>) =>
  getBadges({ ...NEW_LEARNER, ...stats })
    .filter((badge) => badge.earned)
    .map((badge) => badge.id);

describe("getBadges", () => {
  it("has nothing earned for a new learner", () => {
    expect(earnedIds({})).toEqual([]);
  });

  it("earns each ladder rung once its target is reached", () => {
    expect(earnedIds({ lessonsCompleted: 5, xp: 100 })).toEqual(["lessons-1", "lessons-5", "xp-100"]);
  });

  it("earns streak badges only from recorded milestones, not the current streak", () => {
    expect(earnedIds({ streakDays: 7 })).toEqual([]);
    expect(earnedIds({ earnedStreakMilestones: [3] })).toEqual(["streak-3"]);
  });

  it("does not count Bronze as a league badge", () => {
    expect(earnedIds({ highestLeagueIndex: 0 })).toEqual([]);
    expect(earnedIds({ highestLeagueIndex: 1 })).toEqual(["league-silver"]);
  });

  it("caps progress at the target", () => {
    const badge = getBadges({ ...NEW_LEARNER, xp: 40 }).find((entry) => entry.id === "xp-100");
    expect(badge?.progress).toEqual({ target: 100, current: 40, noun: "XP" });
  });
});

describe("featured badges", () => {
  const badges = getBadges({ ...NEW_LEARNER, lessonsCompleted: 5, xp: 500, practiceSessions: 1 });

  it("shows pinned earned badges, in the order they were pinned", () => {
    expect(getFeaturedBadges(badges, ["xp-100", "lessons-1"]).map((badge) => badge.id)).toEqual(["xp-100", "lessons-1"]);
  });

  it("ignores a pin that is not earned", () => {
    expect(getFeaturedBadges(badges, ["xp-2500"]).map((badge) => badge.id)).not.toContain("xp-2500");
  });

  it("falls back to the best badge from each category", () => {
    expect(getFeaturedBadges(badges).map((badge) => badge.id)).toEqual(["lessons-5", "practice-1", "xp-500"]);
  });

  it("keeps the three most recent pins", () => {
    expect(toggleFeaturedBadge(["a", "b", "c"], "d")).toEqual(["b", "c", "d"]);
    expect(toggleFeaturedBadge(["a", "b"], "a")).toEqual(["b"]);
  });
});

describe("getNextBadge", () => {
  it("is the unearned badge nearest to done", () => {
    expect(getNextBadge(getBadges({ ...NEW_LEARNER, xp: 90 }))?.id).toBe("xp-100");
  });

  it("is nothing for a learner who has not started", () => {
    expect(getNextBadge(getBadges(NEW_LEARNER))).toBeUndefined();
  });
});
