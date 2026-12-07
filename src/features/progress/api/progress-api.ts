import { apiRequest } from "~/lib/api/api-client";
import type { ProgressSummary } from "~/types/progress";

// The header's XP and streak, taken from the server's Home projection.
export async function getProgressSummary(): Promise<ProgressSummary> {
  const { stats } = await apiRequest<{ stats: ProgressSummary }>("learners/me/home");
  return stats;
}
