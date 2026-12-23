import { NextResponse } from "next/server";
import {
  getNqmScholars,
  enrollNqmScholar,
  evaluateNqmScholar,
} from "@/lib/nqm/nqm-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { NqmScholarTrack } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const track = (searchParams.get("track") as NqmScholarTrack) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const scholars = getNqmScholars({ track, query });
    return NextResponse.json({ success: true, data: scholars });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NQM quantum scholars" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_name || !body.department || !body.apaar_id || !body.research_topic) {
      return NextResponse.json(
        { success: false, error: "Missing required NQM quantum scholar fields" },
        { status: 400 }
      );
    }
    const textValues = [body.scholar_name, body.department, body.apaar_id, body.research_topic];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in NQM scholar profile" },
        { status: 400 }
      );
    }

    const created = enrollNqmScholar({
      scholar_name: sanitizeInput(body.scholar_name, 120),
      scholar_track: body.scholar_track || "NQM Ph.D. Quantum Architecture Scholar",
      department: sanitizeInput(body.department, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      research_topic: sanitizeInput(body.research_topic, 180),
      monthly_stipend_inr: Number(body.monthly_stipend_inr ?? 31000),
      benchmark_fidelity_score: Number(body.benchmark_fidelity_score ?? 94),
      status: body.status || "Active NQM Fellow",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to enroll NQM scholar" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_code) {
      return NextResponse.json(
        { success: false, error: "scholar_code is required" },
        { status: 400 }
      );
    }
    const updated = evaluateNqmScholar(body.scholar_code, body.status || "Circuit Fidelity Verified");
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "NQM scholar record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to evaluate NQM scholar" },
      { status: 400 }
    );
  }
}
