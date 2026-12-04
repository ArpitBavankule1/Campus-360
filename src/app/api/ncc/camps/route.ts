import { NextResponse } from "next/server";
import { getNccCamps, createNccCamp } from "@/lib/ncc/ncc-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { NccCampType, NccCampStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const campType = (searchParams.get("campType") as NccCampType) || undefined;
    const status = (searchParams.get("status") as NccCampStatus) || undefined;

    const camps = getNccCamps({ campType, status });
    return NextResponse.json({ success: true, data: camps });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NCC camps" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.camp_title || !body.camp_type || !body.location) {
      return NextResponse.json(
        { success: false, error: "Missing required NCC camp fields" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.camp_title) || containsXSS(body.camp_title)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in camp submission" },
        { status: 400 }
      );
    }

    const newCamp = createNccCamp({
      camp_title: sanitizeInput(body.camp_title, 180),
      camp_type: body.camp_type,
      location: sanitizeInput(body.location, 150),
      start_date: body.start_date || new Date().toISOString(),
      end_date: body.end_date || new Date().toISOString(),
      duration_days: Number(body.duration_days ?? 10),
      cadets_nominated: Number(body.cadets_nominated ?? 25),
      sanctioned_messing_grant: Number(body.sanctioned_messing_grant ?? 45000),
      medal_tally_notes: body.medal_tally_notes
        ? sanitizeInput(body.medal_tally_notes, 300)
        : undefined,
      status: body.status || "Scheduled",
    });
    return NextResponse.json({ success: true, data: newCamp }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create NCC camp" },
      { status: 400 }
    );
  }
}
