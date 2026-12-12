import { NextResponse } from "next/server";
import { getSidhAssessments, createSidhAssessment } from "@/lib/sidh/sidh-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { SidhAssessmentStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const qpCode = sanitizeInput(searchParams.get("qpCode") || "", 32) || undefined;
    const status = (searchParams.get("status") as SidhAssessmentStatus) || undefined;
    const batches = getSidhAssessments({ qpCode, status });
    return NextResponse.json({ success: true, data: batches });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch SIDH assessment batches";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.course_title || !body.assessing_body || !body.assessor_name) {
      return NextResponse.json(
        { success: false, error: "Missing required SSC assessment batch fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.course_title) ||
      containsXSS(body.course_title) ||
      containsSQLInjection(body.assessor_name)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in assessment payload" },
        { status: 400 }
      );
    }

    const batch = createSidhAssessment({
      qp_code: sanitizeInput(body.qp_code || "SSC/Q8104", 32),
      course_title: sanitizeInput(body.course_title, 160),
      assessing_body: sanitizeInput(body.assessing_body, 160),
      assessor_name: sanitizeInput(body.assessor_name, 120),
      assessment_date: body.assessment_date || new Date(Date.now() + 7 * 86400000).toISOString(),
      candidates_appeared: Number(body.candidates_appeared ?? 45),
      candidates_passed: Number(body.candidates_passed ?? 42),
      avg_score_pct: Number(body.avg_score_pct ?? 85.0),
      status: body.status || "Scheduled",
    });

    return NextResponse.json({ success: true, data: batch }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create SIDH assessment batch";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
