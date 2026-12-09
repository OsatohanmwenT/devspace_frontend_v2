export type LeaderboardEntry = {
  id: string;
  name: string;
  // The learner's path; empty on the season board.
  role: string;
  tag: "PRO" | null;
  score: number;
  rank: number;
  isCurrentUser: boolean;
  // Places climbed since yesterday; null when there is no yesterday to compare to.
  delta: number | null;
};

export type LeaderboardLeague = {
  name: string;
  color: string;
  promoteCount: number;
  demoteCount: number;
};

// A rival as the competitor drawer shows them. The counts the server leaves
// out for a learner are null.
export type RivalProfile = {
  streakDays: number;
  conceptsWithCorrectEvidence: number;
  conceptsMastered: number | null;
  reinforcementChecks: number;
  projectMilestones: number | null;
  recentProof: string;
};
