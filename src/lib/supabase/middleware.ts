import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "@/types/database.types";
import { getRoleDashboardPath } from "@/lib/auth/paths";
import {
  CAMPUS_SESSION_COOKIE,
  isSupabaseConfigured,
  verifySignedSessionToken,
} from "@/lib/auth/session";

const PROTECTED_PREFIXES = ["/dashboard", "/faculty", "/hod", "/admin"];
const AUTH_ROUTES = ["/login", "/register", "/forgot-password"];

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  // 1. Check signed institutional campus_session cookie first
  const sessionCookie = request.cookies.get(CAMPUS_SESSION_COOKIE)?.value;
  const localSession = await verifySignedSessionToken(sessionCookie);

  let effectiveRole: string | null = localSession?.role ?? null;
  let isAuthenticated = Boolean(localSession);

  // 2. Refresh Supabase Auth session only when real Supabase credentials exist
  if (!isAuthenticated && isSupabaseConfigured()) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    const supabase = createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    });

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        isAuthenticated = true;
        effectiveRole = (user.user_metadata?.role as string) || "student";
      }
    } catch {
      // Treat unreachable Supabase cleanly without crashing edge proxy
    }
  }

  const { pathname } = request.nextUrl;

  const isProtectedRoute = PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  // 3. Unauthenticated users trying to access protected routes -> redirect to /login
  if (!isAuthenticated && isProtectedRoute) {
    const redirectUrl = new URL("/login", request.url);
    redirectUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  // 4. Authenticated users trying to access login/register/forgot-password -> redirect to their role dashboard
  if (isAuthenticated && isAuthRoute) {
    const destination = getRoleDashboardPath(effectiveRole || "student");
    return NextResponse.redirect(new URL(destination, request.url));
  }

  // 5. Role-based route enforcement
  if (isAuthenticated && isProtectedRoute) {
    const userRole = effectiveRole || "student";

    if (pathname.startsWith("/admin") && userRole !== "admin") {
      return NextResponse.redirect(new URL(getRoleDashboardPath(userRole), request.url));
    }

    if (pathname.startsWith("/hod") && userRole !== "hod" && userRole !== "admin") {
      return NextResponse.redirect(new URL(getRoleDashboardPath(userRole), request.url));
    }

    if (
      pathname.startsWith("/faculty") &&
      userRole !== "faculty" &&
      userRole !== "hod" &&
      userRole !== "admin"
    ) {
      return NextResponse.redirect(new URL(getRoleDashboardPath(userRole), request.url));
    }
  }

  return supabaseResponse;
}
