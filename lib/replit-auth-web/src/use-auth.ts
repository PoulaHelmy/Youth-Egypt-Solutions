import {
  useState,
  useEffect,
  useCallback,
  useContext,
  createContext,
  useRef,
} from "react";
import type { AuthUser } from "@workspace/api-client-react";

export type { AuthUser };

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (returnTo?: string) => void;
  logout: () => void;
  refetch: () => Promise<void>;
}

async function fetchAuthUser(): Promise<AuthUser | null> {
  const res = await fetch("/api/auth/user", {
    credentials: "include",
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { user: AuthUser | null };
  return data.user ?? null;
}

export const AuthContext = createContext<AuthState | null>(null);

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (ctx) return ctx;

  // Fallback standalone hook (no provider)
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [user, setUser] = useState<AuthUser | null>(null);
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [isLoading, setIsLoading] = useState(true);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    let cancelled = false;
    fetchAuthUser()
      .then((u) => { if (!cancelled) { setUser(u); setIsLoading(false); } })
      .catch(() => { if (!cancelled) { setUser(null); setIsLoading(false); } });
    return () => { cancelled = true; };
  }, []);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const refetch = useCallback(async () => {
    setIsLoading(true);
    try { setUser(await fetchAuthUser()); }
    catch { setUser(null); }
    finally { setIsLoading(false); }
  }, []);

  return {
    user, isLoading, isAuthenticated: !!user,
    login: (returnTo = "/dashboard") => { window.location.href = `/api/login?returnTo=${encodeURIComponent(returnTo)}`; },
    logout: () => { window.location.href = "/api/logout"; },
    refetch,
  };
}
