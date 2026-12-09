// The profile's achievement collection. Each badge is a collectible coin, earned
// or not, never a counter. This module only decides whether something is earned
// and how close the learner is. Everything is derived from progress the app
// already records, so a badge can never drift out of sync with what it marks.
import { LEAGUES } from "~/config/leagues";
import { STREAK_MILESTONES } from "~/config/streak-milestones";

export type BadgeCategory = "streak" | "learning" | "practice" | "xp" | "league" | "profile";

export type Badge = {
  id: string;
  category: BadgeCategory;
  label: string;
  description: string;
  earned: boolean;
  // How far along an unearned badge is. Null when it is all or nothing.
  progress: { target: number; current: number; noun: string } | null;
  // A league badge is minted in its league's metal.
  tint?: string;
};

export type BadgeStats = {
  streakDays: number;
  longestStreak: number;
  earnedStreakMilestones: number[];
  lessonsCompleted: number;
  milestonesPassed: number;
  regionsCompleted: number;
  practiceSessions: number;
  xp: number;
  highestLeagueIndex: number;
  seasonRewards: number;
  profileComplete: boolean;
  linkCount: number;
};

export const BADGE_CATEGORIES: { id: BadgeCategory; label: string }[] = [
  { id: "streak", label: "Streaks" },
  { id: "learning", label: "Learning" },
  { id: "practice", label: "Practice" },
  { id: "xp", label: "Experience" },
  { id: "league", label: "Leagues" },
  { id: "profile", label: "Profile" },
];

export const MAX_FEATURED_BADGES = 3;

type Rung = { id: string; label: string; description: string; target: number };

// One rung of a ladder: earned once `current` reaches `target`.
function ladder(category: BadgeCategory, current: number, noun: string | null, rungs: Rung[]): Badge[] {
  return rungs.map(({ id, label, description, target }) => ({
    id,
    category,
    label,
    description,
    earned: current >= target,
    progress: noun ? { target, current: Math.min(current, target), noun } : null,
  }));
}

export function getBadges(stats: BadgeStats): Badge[] {
  const bestStreak = Math.max(stats.streakDays, stats.longestStreak);
  const streak: Badge[] = STREAK_MILESTONES.map((tier) => ({
    id: `streak-${tier.days}`,
    category: "streak",
    label: tier.label,
    description: `Keep a ${tier.days}-day learning streak`,
    earned: stats.earnedStreakMilestones.includes(tier.days),
    progress: { target: tier.days, current: Math.min(bestStreak, tier.days), noun: "days" },
  }));

  const learning = [
    ...ladder("learning", stats.lessonsCompleted, "modules", [
      { id: "lessons-1", label: "First steps", description: "Complete your first module", target: 1 },
      { id: "lessons-5", label: "Warmed up", description: "Complete 5 modules", target: 5 },
      { id: "lessons-15", label: "Deep in it", description: "Complete 15 modules", target: 15 },
      { id: "lessons-30", label: "Scholar", description: "Complete 30 modules", target: 30 },
    ]),
    ...ladder("learning", stats.milestonesPassed, "milestones", [
      { id: "milestone-1", label: "Proven", description: "Pass your first milestone", target: 1 },
      { id: "milestone-3", label: "Certified", description: "Pass 3 milestones", target: 3 },
    ]),
    ...ladder("learning", stats.regionsCompleted, "sections", [
      { id: "region-1", label: "Section cleared", description: "Finish every module in a section", target: 1 },
    ]),
  ];

  const practice = ladder("practice", stats.practiceSessions, "sessions", [
    { id: "practice-1", label: "First rep", description: "Finish a practice session", target: 1 },
    { id: "practice-10", label: "In the gym", description: "Finish 10 practice sessions", target: 10 },
    { id: "practice-25", label: "Muscle memory", description: "Finish 25 practice sessions", target: 25 },
  ]);

  const xp = ladder(
    "xp",
    stats.xp,
    "XP",
    [
      { id: "xp-100", label: "Spark", target: 100 },
      { id: "xp-500", label: "Charged", target: 500 },
      { id: "xp-1000", label: "Powerhouse", target: 1000 },
      { id: "xp-2500", label: "Supernova", target: 2500 },
    ].map((rung) => ({ ...rung, description: `Earn ${rung.target.toLocaleString("en-US")} XP` })),
  );

  // Bronze is where everyone starts, so only climbing past it counts.
  const league: Badge[] = [
    ...LEAGUES.slice(1).map((entry, offset) => ({
      ...ladder("league", stats.highestLeagueIndex, null, [
        { id: `league-${entry.id}`, label: `${entry.name.replace(/ League$/, "")} climber`, description: `Reach the ${entry.name}`, target: offset + 1 },
      ])[0],
      tint: entry.color,
    })),
    ...ladder("league", stats.seasonRewards, null, [{ id: "season-reward", label: "On the podium", description: "Finish a season with a reward", target: 1 }]),
  ];

  const profile = [
    ...ladder("profile", stats.profileComplete ? 1 : 0, null, [{ id: "profile-complete", label: "Ready to share", description: "Finish every profile quest", target: 1 }]),
    ...ladder("profile", stats.linkCount, "links", [{ id: "profile-links", label: "Well connected", description: "Add 3 links to your profile", target: 3 }]),
  ];

  return [...streak, ...learning, ...practice, ...xp, ...league, ...profile];
}

// What the profile header shows beside the name. Pinned badges win, in the order
// they were pinned; with nothing pinned, the best badge from each category
// stands in (the last earned one, since each ladder climbs).
export function getFeaturedBadges(badges: Badge[], pinnedIds: string[] = []) {
  const earned = badges.filter((badge) => badge.earned);
  const pinned = pinnedIds.map((id) => earned.find((badge) => badge.id === id)).filter((badge): badge is Badge => Boolean(badge));
  if (pinned.length) return pinned.slice(0, MAX_FEATURED_BADGES);

  return BADGE_CATEGORIES.map((category) => earned.filter((badge) => badge.category === category.id).at(-1))
    .filter((badge): badge is Badge => Boolean(badge))
    .slice(0, MAX_FEATURED_BADGES);
}

export function toggleFeaturedBadge(pinnedIds: string[], id: string) {
  return pinnedIds.includes(id) ? pinnedIds.filter((pinned) => pinned !== id) : [...pinnedIds, id].slice(-MAX_FEATURED_BADGES);
}

const completion = (badge: Badge) => (badge.progress ? badge.progress.current / badge.progress.target : 0);

// Unearned badges, closest to done first.
export const byClosest = (badges: Badge[]) => badges.filter((badge) => !badge.earned).sort((a, b) => completion(b) - completion(a));

// The badge the learner is nearest to, if they have started on any.
export const getNextBadge = (badges: Badge[]) => byClosest(badges.filter((badge) => badge.progress && badge.progress.current > 0))[0];
