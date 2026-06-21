"use client";

import { useEffect, useState } from "react";

export interface SessionUser {
  userId: string;
  name: string;
  tier: "Insider" | "Curator" | "Vault";
  isSeller: boolean;
}

interface SessionState {
  user: SessionUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

/**
 * Task B6 — useSession() hook.
 * Fetches the current session from /api/auth/session.
 * Returns loading state, user data, and isAuthenticated flag.
 */
export function useSession(): SessionState {
  const [state, setState] = useState<SessionState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data?.user) {
          setState({ user: data.user, isLoading: false, isAuthenticated: true });
        } else {
          setState({ user: null, isLoading: false, isAuthenticated: false });
        }
      })
      .catch(() => {
        if (cancelled) return;
        setState({ user: null, isLoading: false, isAuthenticated: false });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}