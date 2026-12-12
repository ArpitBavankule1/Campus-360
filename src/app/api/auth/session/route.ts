import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  CAMPUS_SESSION_COOKIE,
  verifySignedSessionToken,
  isSupabaseConfigured,
} from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import type { Profile, UserRole } from "@/types";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get(CAMPUS_SESSION_COOKIE)?.value;
    const verifiedSession = await verifySignedSessionToken(sessionToken);

    if (verifiedSession) {
      const profile: Partial<Profile> = {
        id: verifiedSession.id,
        email: verifiedSession.email,
        full_name: verifiedSession.full_name,
        role: verifiedSession.role,
        college_id: verifiedSession.college_id ?? undefined,
        department_id: verifiedSession.department_id ?? null,
        student_id: verifiedSession.student_id ?? null,
        year: verifiedSession.year ?? null,
        division: verifiedSession.division ?? null,
      };

      return NextResponse.json({
        authenticated: true,
        user: {
          id: verifiedSession.id,
          email: verifiedSession.email,
          role: verifiedSession.role,
          user_metadata: {
            full_name: verifiedSession.full_name,
            role: verifiedSession.role,
          },
        },
        profile,
        role: verifiedSession.role,
      });
    }

    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        let profileData: Profile | null = null;
        let role = (user.user_metadata?.role as UserRole) || "student";

        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

        if (profile) {
          profileData = profile as unknown as Profile;
          role = profile.role as UserRole;
        }

        return NextResponse.json({
          authenticated: true,
          user,
          profile: profileData,
          role,
        });
      }
    }

    return NextResponse.json({
      authenticated: false,
      user: null,
      profile: null,
      role: null,
    });
  } catch {
    return NextResponse.json({
      authenticated: false,
      user: null,
      profile: null,
      role: null,
    });
  }
}
