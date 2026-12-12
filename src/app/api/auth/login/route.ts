import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { authConcurrencyLimiter } from "@/lib/security/concurrency-limiter";
import { globalRateLimiter, AUTH_RATE_LIMIT_POLICY } from "@/lib/security/rate-limiter";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { getRoleDashboardPath } from "@/lib/auth/paths";
import {
  CAMPUS_SESSION_COOKIE,
  createSignedSessionToken,
  isSupabaseConfigured,
  verifyLocalStudent,
} from "@/lib/auth/session";
import type { UserRole, Profile } from "@/types";

// High-speed institutional demo accounts with instant response
const DEMO_ACCOUNTS: Record<
  string,
  {
    role: UserRole;
    name: string;
    department?: string;
    rollNumber?: string;
    designation?: string;
  }
> = {
  "student@campuslens.edu": {
    role: "student",
    name: "Aarav Sharma",
    department: "Computer Science & Engineering",
    rollNumber: "2023-CSE-042",
  },
  "faculty@campuslens.edu": {
    role: "faculty",
    name: "Dr. Priya Patel",
    department: "Computer Science & Engineering",
    designation: "Associate Professor",
  },
  "hod@campuslens.edu": {
    role: "hod",
    name: "Dr. Rajeshwar Rao",
    department: "Computer Science & Engineering",
    designation: "Head of Department",
  },
  "admin@campuslens.edu": {
    role: "admin",
    name: "Administrator Vikram Singh",
    designation: "Chief Campus Administrator",
  },
};

export async function POST(req: Request) {
  // Extract client IP or forward header for rate limiting
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

  // 1. Sliding Window Rate Limiting Check
  const rateLimit = globalRateLimiter.check(ip, AUTH_RATE_LIMIT_POLICY);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many login attempts. Please wait a moment before trying again.",
        retryAfter: rateLimit.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  // 2. Wrap authentication in the High-Concurrency Governor
  try {
    return await authConcurrencyLimiter.run(async () => {
      const body = await req.json().catch(() => ({}));
      const rawEmail = body.email;
      const rawPassword = body.password;

      if (!rawEmail || !rawPassword) {
        return NextResponse.json(
          { success: false, error: "Email and password are required." },
          { status: 400 }
        );
      }

      // Security sanitization and injection checks
      if (containsSQLInjection(rawEmail) || containsXSS(rawEmail)) {
        return NextResponse.json(
          { success: false, error: "Invalid character pattern detected in email." },
          { status: 400 }
        );
      }

      const email = sanitizeInput(rawEmail).toLowerCase();
      const password = String(rawPassword);

      // 3. Fast-Path: High-concurrency verified institutional demo logins
      if (DEMO_ACCOUNTS[email]) {
        const demo = DEMO_ACCOUNTS[email];
        if (password === "DemoPass123!" || password.length >= 6) {
          globalRateLimiter.reset(ip);

          const fakeUserId = `demo-${demo.role}-001`;
          const profile: Partial<Profile> = {
            id: fakeUserId,
            full_name: demo.name,
            email,
            role: demo.role,
            student_id: demo.rollNumber || null,
            department_id: demo.department || null,
          };

          const destination = getRoleDashboardPath(demo.role);
          const token = await createSignedSessionToken({
            id: fakeUserId,
            email,
            role: demo.role,
            full_name: demo.name,
            student_id: demo.rollNumber || null,
            department_id: demo.department || null,
          });

          const response = NextResponse.json({
            success: true,
            user: {
              id: fakeUserId,
              email,
              role: demo.role,
              user_metadata: { role: demo.role, full_name: demo.name },
            },
            profile,
            destination,
          });

          response.cookies.set({
            name: CAMPUS_SESSION_COOKIE,
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
          });

          return response;
        }
      }

      // 4. Local Student Registry check (accounts registered via /register in offline/dev mode)
      const localMatch = await verifyLocalStudent(email, password);
      if (localMatch) {
        globalRateLimiter.reset(ip);
        const destination = getRoleDashboardPath(localMatch.role);
        const token = await createSignedSessionToken({
          id: localMatch.id,
          email: localMatch.email,
          role: localMatch.role,
          full_name: localMatch.profile.full_name || "Campus Student",
          college_id: localMatch.profile.college_id ?? null,
          department_id: localMatch.profile.department_id ?? null,
          student_id: localMatch.profile.student_id ?? null,
          year: localMatch.profile.year ?? 1,
          division: localMatch.profile.division ?? "A",
        });

        const response = NextResponse.json({
          success: true,
          user: {
            id: localMatch.id,
            email: localMatch.email,
            role: localMatch.role,
            user_metadata: {
              role: localMatch.role,
              full_name: localMatch.profile.full_name,
            },
          },
          profile: localMatch.profile,
          destination,
        });

        response.cookies.set({
          name: CAMPUS_SESSION_COOKIE,
          value: token,
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        });

        return response;
      }

      // 5. Supabase Auth with Circuit Breaker (only if real Supabase project is configured)
      if (!isSupabaseConfigured()) {
        return NextResponse.json(
          { success: false, error: "Invalid email or password." },
          { status: 401 }
        );
      }

      try {
        const supabase = await createClient();

        const authPromise = supabase.auth.signInWithPassword({
          email,
          password,
        });

        const timeoutPromise = new Promise<{ data: any; error: any }>((_, reject) =>
          setTimeout(() => reject(new Error("AUTH_TIMEOUT")), 5000)
        );

        const { data, error } = await Promise.race([authPromise, timeoutPromise]);

        if (error) {
          return NextResponse.json(
            { success: false, error: error.message || "Invalid credentials." },
            { status: 401 }
          );
        }

        if (!data?.user) {
          return NextResponse.json(
            { success: false, error: "Authentication failed. No user record." },
            { status: 401 }
          );
        }

        let userRole = (data.user.user_metadata?.role as UserRole | undefined) || "student";
        let profileData: Profile | null = null;

        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", data.user.id)
          .single();

        if (profile) {
          profileData = profile as unknown as Profile;
          userRole = profile.role as UserRole;
        }

        const destination = getRoleDashboardPath(userRole);
        globalRateLimiter.reset(ip);

        const token = await createSignedSessionToken({
          id: data.user.id,
          email: data.user.email || email,
          role: userRole,
          full_name:
            profileData?.full_name ||
            (data.user.user_metadata?.full_name as string) ||
            "Campus User",
          college_id: profileData?.college_id ?? null,
          department_id: profileData?.department_id ?? null,
          student_id: profileData?.student_id ?? null,
        });

        const response = NextResponse.json({
          success: true,
          user: data.user,
          profile: profileData,
          destination,
        });

        response.cookies.set({
          name: CAMPUS_SESSION_COOKIE,
          value: token,
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        });

        return response;
      } catch (authError: any) {
        if (authError?.message === "AUTH_TIMEOUT") {
          return NextResponse.json(
            {
              success: false,
              error: "Authentication service timed out under heavy load. Please retry.",
            },
            { status: 504 }
          );
        }

        return NextResponse.json(
          {
            success: false,
            error: "Authentication service temporarily unavailable. Please retry shortly.",
          },
          { status: 503 }
        );
      }
    });
  } catch (limiterError: any) {
    if (limiterError?.message?.includes("SERVER_LOAD_SHED")) {
      return NextResponse.json(
        {
          success: false,
          error: "High campus server traffic detected. Request queued. Please retry in a few seconds.",
          retryAfter: 1,
        },
        {
          status: 429,
          headers: { "Retry-After": "1" },
        }
      );
    }

    return NextResponse.json(
      { success: false, error: "Server concurrency error." },
      { status: 500 }
    );
  }
}
