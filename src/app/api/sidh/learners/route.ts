import { NextResponse } from "next/server";
import { getSidhLearners, enrollSidhLearner, updateSidhLearner } from "@/lib/sidh/sidh-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { SidhLearnerStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const qpCode = sanitizeInput(searchParams.get("qpCode") || "", 32) || undefined;
    const status = (searchParams.get("status") as SidhLearnerStatus) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const learners = getSidhLearners({ qpCode, status, query });
    return NextResponse.json({ success: true, data: learners });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch SIDH learners";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.full_name || !body.department || !body.apaar_id) {
      return NextResponse.json(
        { success: false, error: "Missing required SIDH learner enrollment fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.full_name) ||
      containsXSS(body.full_name) ||
      containsSQLInjection(body.apaar_id)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in learner profile" },
        { status: 400 }
      );
    }

    const enrolled = enrollSidhLearner({
      full_name: sanitizeInput(body.full_name, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      department: sanitizeInput(body.department, 120),
      academic_year: body.academic_year || "3rd Year",
      qp_code: sanitizeInput(body.qp_code || "SSC/Q8104", 32),
      course_title: sanitizeInput(body.course_title || "Applied Generative AI & MLOps Engineer", 160),
      nsqf_level: body.nsqf_level || "Level 6.0",
      ekyc_verified: body.ekyc_verified !== false,
      hours_completed: Number(body.hours_completed ?? 180),
      hours_required: Number(body.hours_required ?? 240),
      status: body.status || "In Training",
    });

    return NextResponse.json({ success: true, data: enrolled }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to enroll SIDH learner";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.sidh_learner_id) {
      return NextResponse.json(
        { success: false, error: "sidh_learner_id is required" },
        { status: 400 }
      );
    }
    const updated = updateSidhLearner(body.sidh_learner_id, body);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "SIDH learner record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update SIDH learner";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
