import { LEAGUES } from "~/config/leagues";
import { getMockProfileDetails, saveMockProfileDetails } from "~/mocks/profile-details";
import { getMockProfile } from "~/mocks/profile";
import { getMockProgress } from "~/mocks/progress";
import { derivePathProgress } from "~/mocks/paths/derive-path-progress";
import { explorePaths, getPath } from "~/mocks/paths/get-path";
import type { Profile } from "~/types/profile";
import type { ProfileDetails } from "~/types/profile-details";
import type { BadgeStats } from "../lib/badges";

export type ProfileRegion = {
  id: string;
  title: string;
  summary: string;
  goals: string[];
  lessonsTotal: number;
  lessonsCompleted: number;
  milestonesTotal: number;
  // Months the region's lessons were finished in, when the dates are known.
  firstCompletedAt: string | null;
  lastCompletedAt: string | null;
};

export type ProfileMilestone = { id: string; title: string; regionTitle: string; completedAt: string | null };

export type ProfilePageData = {
  profile: Profile;
  details: ProfileDetails;
  xp: number;
  streakDays: number;
  longestStreak: number;
  seasonCoins: number;
  league: { name: string; color: string };
  path: { title: string; level: string; lessonsTotal: number; lessonsCompleted: number; milestonesTotal: number; tools: string[] };
  // Only the regions with lessons behind them; placeholder ones name what is coming.
  regions: ProfileRegion[];
  milestones: ProfileMilestone[];
  nextMilestone: { title: string; lessonsUntil: number } | null;
  badgeStats: Omit<BadgeStats, "profileComplete" | "linkCount">;
};

const isPlaceholder = (lessonIds: string[]) => lessonIds.length === 1 && lessonIds[0].endsWith("-preview");

const earliest = (dates: string[]) => dates.sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

// Mock-backed for now, from the same stores as home and paths. When the backend
// exists, only this body changes.
export async function getProfilePage(): Promise<ProfilePageData | null> {
  const profile = getMockProfile();
  if (!profile) return null;

  const progress = getMockProgress();
  const path = getPath(profile.pathId);
  const derived = derivePathProgress(path, progress.completedLessons);
  const authored = derived.regions.filter((region) => !isPlaceholder(region.lessons.map((lesson) => lesson.id)));
  const doneAt = (lessonId: string) => progress.completedLessons[lessonId]?.completedAt ?? null;

  const regions = authored.map((region) => {
    const stamps = earliest(region.lessons.filter((lesson) => lesson.derivedState === "completed").flatMap((lesson) => doneAt(lesson.id) ?? []));
    return {
      id: region.id,
      title: region.title,
      summary: region.summary,
      goals: region.goals ?? [],
      lessonsTotal: region.lessonsTotal,
      lessonsCompleted: region.lessonsCompleted,
      milestonesTotal: region.lessons.filter((lesson) => lesson.checkpoint).length,
      firstCompletedAt: stamps[0] ?? null,
      lastCompletedAt: stamps.at(-1) ?? null,
    };
  });

  const milestones = authored.flatMap((region) =>
    region.lessons
      .filter((lesson) => lesson.checkpoint && lesson.derivedState === "completed")
      .map((lesson) => ({ id: lesson.id, title: lesson.title, regionTitle: region.title, completedAt: doneAt(lesson.id) })),
  );

  const lessonsCompleted = regions.reduce((total, region) => total + region.lessonsCompleted, 0);
  const league = LEAGUES[0];
  const coveredAreas = regions.filter((region) => region.lessonsCompleted > 0).map((region) => region.title);
  const tools = explorePaths.find((entry) => entry.id === path.id)?.tools ?? [];

  return {
    profile,
    details: getMockProfileDetails(),
    xp: progress.xp,
    streakDays: progress.streakDays,
    longestStreak: progress.longestStreak,
    seasonCoins: progress.seasonCoins,
    league: { name: league.name, color: league.color },
    path: {
      title: path.title,
      level: "Learning path",
      lessonsTotal: regions.reduce((total, region) => total + region.lessonsTotal, 0),
      lessonsCompleted,
      milestonesTotal: regions.reduce((total, region) => total + region.milestonesTotal, 0),
      tools: [...new Set([...tools, ...coveredAreas])],
    },
    regions,
    milestones,
    nextMilestone: derived.nextCheckpoint,
    badgeStats: {
      streakDays: progress.streakDays,
      longestStreak: progress.longestStreak,
      earnedStreakMilestones: progress.earnedStreakMilestones,
      lessonsCompleted,
      milestonesPassed: milestones.length,
      regionsCompleted: regions.filter((region) => region.lessonsTotal > 0 && region.lessonsCompleted === region.lessonsTotal).length,
      practiceSessions: Object.keys(progress.completedSessions).length,
      xp: progress.xp,
      // The mock learner never leaves Bronze and has no season rewards yet.
      highestLeagueIndex: 0,
      seasonRewards: 0,
    },
  };
}

export async function saveProfileDetails(changes: Partial<ProfileDetails>): Promise<ProfileDetails> {
  return saveMockProfileDetails(changes);
}
