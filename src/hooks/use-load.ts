"use client";

import { useEffect, useState } from "react";

type LoadState<T> = { status: "loading" } | { status: "ready"; data: T } | { status: "error"; retry: () => void };

// Loads data once on mount. Screens render a loading state from the first
// frame, because every API call is async.
export function useLoad<T>(load: () => Promise<T>): LoadState<T> {
  const [state, setState] = useState<LoadState<T>>({ status: "loading" });

  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let cancelled = false;
    load().then(
      (data) => !cancelled && setState({ status: "ready", data }),
      () => !cancelled && setState({
        status: "error",
        retry: () => {
          setState({ status: "loading" });
          setAttempt((value) => value + 1);
        },
      }),
    );
    return () => {
      cancelled = true;
    };
  }, [load, attempt]);

  return state;
}
