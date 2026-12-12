"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/auth/session";
import type { Profile, UserRole } from "@/types";
import { getRoleDashboardPath } from "@/lib/auth/paths";

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  role: UserRole | null;
  isLoading: boolean;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  role: null,
  isLoading: true,
  signOut: async () => {},
  refreshProfile: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  const loadSession = useCallback(async () => {
    try {
      // 1. Check unified server session (/api/auth/session) first
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated && data.user) {
          setUser(data.user as User);
          setProfile((data.profile as Profile) ?? null);
          setIsLoading(false);
          return;
        }
      }

      // 2. Fallback to browser Supabase session if configured
      if (isSupabaseConfigured()) {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user) {
          setUser(session.user);
          const { data: prof } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", session.user.id)
            .single();
          setProfile((prof as unknown as Profile) ?? null);
          setIsLoading(false);
          return;
        }
      }

      setUser(null);
      setProfile(null);
    } catch {
      setUser(null);
      setProfile(null);
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  const refreshProfile = async () => {
    await loadSession();
  };

  useEffect(() => {
    let isMounted = true;

    loadSession();

    const handleAuthChanged = () => {
      if (isMounted) {
        loadSession();
      }
    };
    window.addEventListener("campus-auth-changed", handleAuthChanged);

    let subscription: { unsubscribe: () => void } | null = null;
    if (isSupabaseConfigured()) {
      const { data } = supabase.auth.onAuthStateChange(async () => {
        if (isMounted) {
          await loadSession();
        }
      });
      subscription = data.subscription;
    }

    return () => {
      isMounted = false;
      window.removeEventListener("campus-auth-changed", handleAuthChanged);
      subscription?.unsubscribe();
    };
  }, [loadSession, supabase]);

  const signOut = async () => {
    try {
      setIsLoading(true);
      await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
      if (isSupabaseConfigured()) {
        await supabase.auth.signOut().catch(() => {});
      }
      setUser(null);
      setProfile(null);
      window.dispatchEvent(new Event("campus-auth-changed"));
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Error signing out:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const role = profile?.role || (user?.user_metadata?.role as UserRole) || null;

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        role,
        isLoading,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export { getRoleDashboardPath };
