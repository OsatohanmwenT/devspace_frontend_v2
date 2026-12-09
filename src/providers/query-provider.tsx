"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { isApiError } from "~/lib/api/api-error";

// Retry only when the server could not be reached or failed (network, 5xx);
// a 4xx answer will not change by asking again.
const shouldRetry = (count: number, error: unknown) =>
  count < 2 && (!isApiError(error) || error.status === 0 || error.status >= 500);

export function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: shouldRetry, staleTime: 30_000 } } }));

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
