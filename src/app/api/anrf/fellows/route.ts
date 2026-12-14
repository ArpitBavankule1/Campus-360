import { NextResponse } from "next/server";
import { getAnrfFellows, enrollAnrfFellow, updateAnrfFellow } from "@/lib/anrf/anrf-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { AnrfFellowStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = (searchParams.get("status") as AnrfFellowStatus) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const fellows = getAnrfFellows({ status, query });
    return NextResponse.json({ success: true, data: fellows });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch PMRF fellows";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.fellow_name || !body.apaar_id || !body.research_topic) {
      return NextResponse.json(
        { success: false, error: "Missing required PMRF fellow fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.fellow_name) ||
      containsXSS(body.fellow_name) ||
      containsSQLInjection(body.research_topic) ||
      containsXSS(body.research_topic)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in PMRF fellow payload" },
        { status: 400 }
      );
    }

    const created = enrollAnrfFellow({
      fellow_name: sanitizeInput(body.fellow_name, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      department: sanitizeInput(body.department || "Computer Science & Engineering", 120),
      research_topic: sanitizeInput(body.research_topic, 180),
      supervisor_name: sanitizeInput(body.supervisor_name || "Dr. Arvind N. Deshmukh", 120),
      fellowship_tier: body.fellowship_tier || "PMRF Year-3 (₹75,000/mo)",
      annual_contingency_lakhs: Number(body.annual_contingency_lakhs ?? 2.0),
      publications_count: Number(body.publications_count ?? 2),
      annual_review_score: Number(body.annual_review_score ?? 92.0),
      status: body.status || "Active Fellow",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to enroll PMRF fellow";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.pmrf_id) {
      return NextResponse.json(
        { success: false, error: "pmrf_id is required" },
        { status: 400 }
      );
    }
    const updated = updateAnrfFellow(body.pmrf_id, body);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "PMRF fellow record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update PMRF fellow";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
