import { NextResponse } from "next/server";
import {
  getIndiaAiFellows,
  enrollIndiaAiFellow,
  evaluateIndiaAiFellow,
} from "@/lib/indiaai/indiaai-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IndiaAiFellowshipTrack } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const track = (searchParams.get("track") as IndiaAiFellowshipTrack) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const fellows = getIndiaAiFellows({ track, query });
    return NextResponse.json({ success: true, data: fellows });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch INDIAai fellows" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_name || !body.department || !body.apaar_id || !body.research_problem_statement) {
      return NextResponse.json(
        { success: false, error: "Missing required INDIAai fellow fields" },
        { status: 400 }
      );
    }
    const textValues = [body.scholar_name, body.department, body.apaar_id, body.research_problem_statement];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in fellow profile" },
        { status: 400 }
      );
    }

    const newFel = enrollIndiaAiFellow({
      scholar_name: sanitizeInput(body.scholar_name, 120),
      fellowship_track: body.fellowship_track || "INDIAai B.Tech Undergraduate Fellow",
      department: sanitizeInput(body.department, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      research_problem_statement: sanitizeInput(body.research_problem_statement, 220),
      monthly_fellowship_inr: Number(body.monthly_fellowship_inr ?? 25000),
      benchmark_score: Number(body.benchmark_score ?? 90),
      status: body.status || "Active Fellowship",
    });

    return NextResponse.json({ success: true, data: newFel }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to enroll INDIAai fellow" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.fellow_code) {
      return NextResponse.json(
        { success: false, error: "fellow_code is required" },
        { status: 400 }
      );
    }
    const updated = evaluateIndiaAiFellow(body.fellow_code, body.status || "Model Evaluated");
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "INDIAai fellow record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update fellow evaluation" },
      { status: 400 }
    );
  }
}
