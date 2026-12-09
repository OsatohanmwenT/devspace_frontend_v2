"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, type ReactNode } from "react";
import { getSession, signInUrl, signOut as signOutRequest, type Session } from "~/lib/api/session-api";
import { useToast } from "~/providers/toast-provider";

// "unavailable" means the backend could not be asked, which is not the same
// as being signed out.
type SessionState =
  | { status: "loading" }
  | { status: "anonymous" }
  | { status: "authenticated"; identity: NonNullable<Session["identity"]> }
  | { status: "unavailable" };

type SessionContextValue = { state: SessionState; signIn: (returnTo?: string) => void; signOut: () => void; retry: () => void };

const SessionContext = createContext<SessionContextValue | null>(null);
const SESSION_KEY = ["session"];

export function SessionProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const query = useQuery({ queryKey: SESSION_KEY, queryFn: getSession, retry: false });
  const logout = useMutation({
    mutationFn: signOutRequest,
    onSuccess: () => {
      queryClient.setQueryData<Session>(SESSION_KEY, { authenticated: false, csrf_token: null, expires_at: null, identity: null });
      toast("Signed out");
    },
    onError: () => toast("Could not sign out. Try again."),
  });

  const state: SessionState = query.isError
    ? { status: "unavailable" }
    : !query.data
      ? { status: "loading" }
      : query.data.authenticated && query.data.identity
        ? { status: "authenticated", identity: query.data.identity }
        : { status: "anonymous" };

  const value: SessionContextValue = {
    state,
    signIn: (returnTo = `${window.location.pathname}${window.location.search}`) => window.location.assign(signInUrl(returnTo)),
    signOut: () => logout.mutate(),
    retry: () => void query.refetch(),
  };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useSession must be used inside SessionProvider");
  return context;
}
