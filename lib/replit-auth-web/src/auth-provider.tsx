import { useState, useEffect, useCallback, type ReactNode } from "react";
import { AuthContext } from "./use-auth";
import type { AuthUser } from "@workspace/api-client-react";

async function fetchAuthUser(): Promise<AuthUser | null> {
  const res = await fetch("/api/auth/user", {
    credentials: "include",
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { user: AuthUser | null };
  return data.user ?? null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchAuthUser()
      .then((u) => { if (!cancelled) { setUser(u); setIsLoading(false); } })
      .catch(() => { if (!cancelled) { setUser(null); setIsLoading(false); } });
    return () => { cancelled = true; };
  }, []);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    try { setUser(await fetchAuthUser()); }
    catch { setUser(null); }
    finally { setIsLoading(false); }
  }, []);

  const login = useCallback((returnTo = "/dashboard") => {
    window.location.href = `/api/login?returnTo=${encodeURIComponent(returnTo)}`;
  }, []);

  const logout = useCallback(() => {
    window.location.href = "/api/logout";
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, login, logout, refetch }}>
      {children}
    </AuthContext.Provider>
  );
}
