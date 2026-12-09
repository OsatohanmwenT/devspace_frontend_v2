import { useQuery } from "@tanstack/react-query";
import { CAPABILITIES_QUERY } from "~/config/player";
import { apiRequest } from "~/lib/api/api-client";
import type { Dataset } from "~/types/lesson-blocks";

// A lesson's tables and images come from its pinned version, so they never
// change while it is open.
const assetUrl = (assetPath: string, assetId: string) => `${assetPath}/${encodeURIComponent(assetId)}?capabilities=${CAPABILITIES_QUERY}`;

// The browser loads an image straight through the backend proxy.
export const imageSrc = (assetPath: string, assetId: string) => `/api/backend/${assetUrl(assetPath, assetId)}`;

// A table's columns and rows. Skipped when there is nothing to fetch.
export function useDataset(assetPath: string | undefined, assetId: string | undefined) {
  return useQuery({
    queryKey: ["lesson-asset", assetPath, assetId],
    queryFn: ({ signal }) => apiRequest<Dataset>(assetUrl(assetPath!, assetId!), { signal }),
    enabled: Boolean(assetPath && assetId),
    staleTime: Infinity,
  });
}
