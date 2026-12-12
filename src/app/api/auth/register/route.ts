import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { authConcurrencyLimiter } from "@/lib/security/concurrency-limiter";
import { globalRateLimiter, AUTH_RATE_LIMIT_POLICY } from "@/lib/security/rate-limiter";
import { containsSQLInjection, containsXSS, sanitizeInput, isValidUUID } from "@/lib/security/sanitize";
import {
  CAMPUS_SESSION_COOKIE,
  createSignedSessionToken,
  isSupabaseConfigured,
  registerLocalStudent,
} from "@/lib/auth/session";
import { getRoleDashboardPath } from "@/lib/auth/paths";

const RESERVED_DEMO_EMAILS = new Set([
  "student@campuslens.edu",
  "faculty@campuslens.edu",
  "hod@campuslens.edu",
  "admin@campuslens.edu",
]);

function isValidEmailFormat(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

  // 1. Rate Limiting Guard
  const rateLimit = globalRateLimiter.check(ip, AUTH_RATE_LIMIT_POLICY);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many registration attempts. Please wait a moment before trying again.",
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

  // 2. High-Concurrency Governor (handles 300-500 concurrent student signups safely)
  try {
    return await authConcurrencyLimiter.run(async () => {
      const body = await req.json().catch(() => ({}));

      const rawName = body.full_name;
      const rawEmail = body.email;
      const rawPassword = body.password;
      const rawStudentId = body.student_id;
      const rawCollegeId = body.college_id;
      const rawDepartmentId = body.department_id;
      const rawYear = body.year;
      const rawDivision = body.division;

      if (!rawName || !rawEmail || !rawPassword || !rawStudentId) {
        return NextResponse.json(
          { success: false, error: "Full name, email, password, and student ID are required." },
          { status: 400 }
        );
      }

      // SQLi & XSS inspection on all text inputs
      const textFields = [rawName, rawEmail, rawStudentId, rawDivision].filter(Boolean);
      if (textFields.some((val) => containsSQLInjection(String(val)) || containsXSS(String(val)))) {
        return NextResponse.json(
          { success: false, error: "Invalid characters detected in registration fields." },
          { status: 400 }
        );
      }

      const fullName = sanitizeInput(rawName, 120);
      const email = sanitizeInput(rawEmail, 160).toLowerCase();
      const password = String(rawPassword);
      const studentId = sanitizeInput(rawStudentId, 64);
      const division = sanitizeInput(rawDivision || "A", 8).toUpperCase();
      const parsedYear = Math.min(Math.max(parseInt(String(rawYear || "1"), 10) || 1, 1), 6);

      const collegeId =
        rawCollegeId && isValidUUID(String(rawCollegeId)) ? String(rawCollegeId).trim() : null;
      const departmentId =
        rawDepartmentId && isValidUUID(String(rawDepartmentId)) ? String(rawDepartmentId).trim() : null;

      if (!isValidEmailFormat(email)) {
        return NextResponse.json(
          { success: false, error: "Please enter a valid email address." },
          { status: 400 }
        );
      }

      if (password.length < 6) {
        return NextResponse.json(
          { success: false, error: "Password must be at least 6 characters long." },
          { status: 400 }
        );
      }

      if (RESERVED_DEMO_EMAILS.has(email)) {
        return NextResponse.json(
          { success: false, error: "An account with this email already exists. Try signing in." },
          { status: 409 }
        );
      }

      // 3. Live Supabase Auth Path (only when real Supabase credentials are configured)
      if (isSupabaseConfigured()) {
        try {
          const supabase = await createClient();
          const signUpPromise = supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName,
                college_id: collegeId,
                department_id: departmentId,
                student_id: studentId,
                year: parsedYear,
                division,
                role: "student",
              },
            },
          });

          const timeoutPromise = new Promise<{ data: any; error: any }>((_, reject) =>
            setTimeout(() => reject(new Error("REGISTER_TIMEOUT")), 5000)
          );

          const { data, error } = await Promise.race([signUpPromise, timeoutPromise]);

          if (error) {
            return NextResponse.json(
              { success: false, error: error.message || "Registration failed." },
              { status: 400 }
            );
          }

          if (data?.user) {
            if (data.user.identities && data.user.identities.length === 0) {
              return NextResponse.json(
                {
                  success: false,
                  error: "An account with this email already exists. Try signing in.",
                },
                { status: 409 }
              );
            }

            const hasSession = Boolean(data.session);
            const destination = getRoleDashboardPath("student");
            const response = NextResponse.json(
              {
                success: true,
                sessionActive: hasSession,
                requiresEmailConfirmation: !hasSession,
                destination,
                user: data.user,
                message: hasSession
                  ? "Account created successfully! Redirecting to student dashboard..."
                  : "Account registered successfully! Please check your email inbox to confirm your account, then sign in.",
              },
              { status: 201 }
            );

            if (hasSession) {
              const token = await createSignedSessionToken({
                id: data.user.id,
                email,
                role: "student",
                full_name: fullName,
                college_id: collegeId,
                department_id: departmentId,
                student_id: studentId,
                year: parsedYear,
                division,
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
            }

            globalRateLimiter.reset(ip);
            return response;
          }
        } catch (supabaseErr: any) {
          // If live Supabase host is unreachable/times out, fall through to institutional fallback
          console.warn("[Register API] Supabase unreachable, falling back to institutional registry:", supabaseErr?.message);
        }
      }

      // 4. Institutional Local Registry (Development / Offline / Placeholder Supabase Mode)
      const { user: localUser, error: localError } = await registerLocalStudent({
        email,
        password,
        full_name: fullName,
        college_id: collegeId,
        department_id: departmentId,
        student_id: studentId,
        year: parsedYear,
        division,
      });

      if (localError || !localUser) {
        return NextResponse.json(
          { success: false, error: localError || "Unable to register student account." },
          { status: 409 }
        );
      }

      const token = await createSignedSessionToken({
        id: localUser.id,
        email: localUser.email,
        role: "student",
        full_name: fullName,
        college_id: collegeId,
        department_id: departmentId,
        student_id: studentId,
        year: parsedYear,
        division,
      });

      globalRateLimiter.reset(ip);
      const destination = getRoleDashboardPath("student");

      const response = NextResponse.json(
        {
          success: true,
          sessionActive: true,
          requiresEmailConfirmation: false,
          destination,
          user: {
            id: localUser.id,
            email: localUser.email,
            role: "student",
            user_metadata: {
              full_name: fullName,
              role: "student",
              college_id: collegeId,
              department_id: departmentId,
              student_id: studentId,
              year: parsedYear,
              division,
            },
          },
          profile: localUser.profile,
          message: "Account created successfully! Redirecting to student dashboard...",
        },
        { status: 201 }
      );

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
    });
  } catch (limiterError: any) {
    if (limiterError?.message?.includes("SERVER_LOAD_SHED")) {
      return NextResponse.json(
        {
          success: false,
          error: "High campus registration traffic detected. Please retry in a few seconds.",
          retryAfter: 1,
        },
        { status: 429, headers: { "Retry-After": "1" } }
      );
    }

    return NextResponse.json(
      { success: false, error: "Server concurrency error during registration." },
      { status: 500 }
    );
  }
}
