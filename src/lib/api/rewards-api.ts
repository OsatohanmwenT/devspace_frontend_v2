import { apiRequest } from "./api-client";

// Gems are granted by the server after a verified completion. The browser only
// reads them: never add gems here, and never call a grant endpoint.
export type Award = { id: string; tile_id: string; gems: number; reason: string; awarded_at: string };

export const GEMS_KEY = ["gems"];

export const getGemBalance = () => apiRequest<{ gems: number }>("learners/me/rewards/balance");

// Newest awards first.
export const getRecentAwards = () => apiRequest<{ items: Award[] }>("learners/me/rewards/history?limit=10");
