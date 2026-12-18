import { NextResponse } from "next/server";
import { getEbsbEvents, createEbsbEvent } from "@/lib/ebsb/ebsb-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { EbsbPillarCategory } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const pillar = (searchParams.get("pillar") as EbsbPillarCategory) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const events = getEbsbEvents({ pillar, query });
    return NextResponse.json({ success: true, data: events });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch EBSB events" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.pillar_category || !body.venue) {
      return NextResponse.json(
        { success: false, error: "title, pillar_category, and venue are required" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.title) || containsXSS(body.title)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in EBSB event payload" },
        { status: 400 }
      );
    }

    const newEvent = createEbsbEvent({
      title: sanitizeInput(body.title, 180),
      pillar_category: body.pillar_category,
      paired_state_focus: sanitizeInput(body.paired_state_focus || "Odisha", 64),
      event_date: body.event_date || new Date().toISOString(),
      venue: sanitizeInput(body.venue, 150),
      participants_count: Number(body.participants_count ?? 120),
      language_phrases_taught: Number(body.language_phrases_taught ?? 20),
      event_status: body.event_status || "Scheduled",
    });

    return NextResponse.json({ success: true, data: newEvent }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to log EBSB event" },
      { status: 400 }
    );
  }
}
