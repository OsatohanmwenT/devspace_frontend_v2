// XP levels escalate so early levels arrive quickly and later ones mean
// something, the same reasoning behind the streak milestone spacing.
const LEVEL_THRESHOLDS = [0, 50, 150, 350, 700, 1200, 2000, 3200, 5000];

export function getLevel(xp = 0) {
  const level = Math.max(1, LEVEL_THRESHOLDS.filter((threshold) => xp >= threshold).length);
  const floor = LEVEL_THRESHOLDS[level - 1];
  const next = LEVEL_THRESHOLDS[level] ?? null;
  return {
    level,
    next,
    percent: next === null ? 100 : Math.floor(((xp - floor) / (next - floor)) * 100),
    remaining: next === null ? 0 : next - xp,
  };
}
