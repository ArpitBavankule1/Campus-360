import { NextResponse } from "next/server";
import { CAMPUS_SESSION_COOKIE, isSupabaseConfigured } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  try {
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      await supabase.auth.signOut().catch(() => {});
    }

    const response = NextResponse.json({ success: true });
    response.cookies.set({
      name: CAMPUS_SESSION_COOKIE,
      value: "",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch {
    const response = NextResponse.json({ success: true });
    response.cookies.delete(CAMPUS_SESSION_COOKIE);
    return response;
  }
}
