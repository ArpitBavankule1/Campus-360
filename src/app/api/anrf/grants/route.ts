import { NextResponse } from "next/server";
import { getAnrfGrants, createAnrfGrant } from "@/lib/anrf/anrf-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { AnrfGrantStatus, AnrfProgramTrack } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const track = (searchParams.get("track") as AnrfProgramTrack) || undefined;
    const status = (searchParams.get("status") as AnrfGrantStatus) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const grants = getAnrfGrants({ track, status, query });
    return NextResponse.json({ success: true, data: grants });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch ANRF grants";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.project_title || !body.principal_investigator || !body.department) {
      return NextResponse.json(
        { success: false, error: "Missing required ANRF research grant fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.project_title) ||
      containsXSS(body.project_title) ||
      containsSQLInjection(body.principal_investigator) ||
      containsXSS(body.principal_investigator)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in grant payload" },
        { status: 400 }
      );
    }

    const created = createAnrfGrant({
      grant_code: body.grant_code ? sanitizeInput(body.grant_code, 32) : undefined,
      project_title: sanitizeInput(body.project_title, 180),
      program_track: body.program_track || "CRG (Core Research Grant)",
      principal_investigator: sanitizeInput(body.principal_investigator, 120),
      department: sanitizeInput(body.department, 120),
      sanctioned_lakhs: Number(body.sanctioned_lakhs ?? 150),
      released_lakhs: Number(body.released_lakhs ?? 60),
      trl_target: sanitizeInput(body.trl_target || "TRL 6 Prototype", 64),
      duration_months: Number(body.duration_months ?? 36),
      grant_status: body.grant_status || "Sanctioned Active",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create ANRF grant";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
