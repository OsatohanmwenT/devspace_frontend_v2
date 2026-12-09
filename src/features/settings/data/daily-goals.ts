export type DailyGoal = { id: string; label: string; minutes: number; xp: number };

export const DAILY_GOALS: DailyGoal[] = [
  { id: "casual", label: "Casual", minutes: 5, xp: 25 },
  { id: "regular", label: "Regular", minutes: 10, xp: 50 },
  { id: "serious", label: "Serious", minutes: 15, xp: 75 },
  { id: "intense", label: "Intense", minutes: 20, xp: 100 },
];

export const DEFAULT_GOAL_MINUTES = 10;
