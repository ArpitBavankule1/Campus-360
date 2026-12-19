import { NextResponse } from "next/server";
import { getMmttpPrograms, createMmttpProgram } from "@/lib/mmttp/mmttp-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { MmttpTrackCategory } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const track = (searchParams.get("track") as MmttpTrackCategory) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const programs = getMmttpPrograms({ track, query });
    return NextResponse.json({ success: true, data: programs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch MMTTP programs" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.track_category || !body.theme_pillar) {
      return NextResponse.json(
        { success: false, error: "title, track_category, and theme_pillar are required" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.title) || containsXSS(body.title)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in MMTTP program title" },
        { status: 400 }
      );
    }

    const newProg = createMmttpProgram({
      title: sanitizeInput(body.title, 180),
      track_category: body.track_category,
      theme_pillar: sanitizeInput(body.theme_pillar, 160),
      duration_days: Number(body.duration_days ?? 8),
      cas_credits: Number(body.cas_credits ?? 2),
      start_date: body.start_date || new Date().toISOString(),
      max_seats: Number(body.max_seats ?? 60),
      enrolled_count: Number(body.enrolled_count ?? 12),
      program_status: body.program_status || "Admissions Open",
    });

    return NextResponse.json({ success: true, data: newProg }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create MMTTP program" },
      { status: 400 }
    );
  }
}
