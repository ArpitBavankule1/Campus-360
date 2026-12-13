import { NextResponse } from "next/server";
import { getVlabsWorkshops, createVlabsWorkshop } from "@/lib/vlabs/vlabs-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { VlabsWorkshopStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = (searchParams.get("status") as VlabsWorkshopStatus) || undefined;
    const workshops = getVlabsWorkshops({ status });
    return NextResponse.json({ success: true, data: workshops });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch Virtual Labs workshops";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.workshop_title || !body.mentor_iit_team) {
      return NextResponse.json(
        { success: false, error: "Missing required Virtual Labs workshop fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.workshop_title) ||
      containsXSS(body.workshop_title) ||
      containsSQLInjection(body.mentor_iit_team)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in workshop payload" },
        { status: 400 }
      );
    }

    const created = createVlabsWorkshop({
      workshop_title: sanitizeInput(body.workshop_title, 180),
      discipline: sanitizeInput(body.discipline || "Computer Science & Engineering", 120),
      mentor_iit_team: sanitizeInput(body.mentor_iit_team, 140),
      workshop_date: body.workshop_date || new Date(Date.now() + 7 * 86400000).toISOString(),
      venue_mode: sanitizeInput(body.venue_mode || "Hybrid Nodal Lab", 120),
      participants_count: Number(body.participants_count ?? 120),
      experiments_covered: Number(body.experiments_covered ?? 8),
      satisfaction_score: Number(body.satisfaction_score ?? 4.9),
      status: body.status || "Scheduled",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create Virtual Labs workshop";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
