import { NextResponse } from "next/server";
import { getSidhCertificates, issueSidhCertificate } from "@/lib/sidh/sidh-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sidhLearnerId = sanitizeInput(searchParams.get("sidhLearnerId") || "", 64) || undefined;
    const certs = getSidhCertificates({ sidhLearnerId });
    return NextResponse.json({ success: true, data: certs });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch SIDH skill certificates";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.sidh_learner_id || !body.learner_name || !body.apaar_id) {
      return NextResponse.json(
        { success: false, error: "Missing required NSQF skill certificate fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.learner_name) ||
      containsXSS(body.learner_name) ||
      containsSQLInjection(body.sidh_learner_id)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const issued = issueSidhCertificate({
      sidh_learner_id: sanitizeInput(body.sidh_learner_id, 64),
      learner_name: sanitizeInput(body.learner_name, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      qp_code: sanitizeInput(body.qp_code || "SSC/Q8104", 32),
      course_title: sanitizeInput(body.course_title || "Applied Generative AI & MLOps Engineer", 160),
      nsqf_level: body.nsqf_level || "Level 6.0",
      abc_credits_banked: Number(body.abc_credits_banked ?? 6),
      theory_score: Number(body.theory_score ?? 45),
      practical_viva_score: Number(body.practical_viva_score ?? 46),
    });

    return NextResponse.json({ success: true, data: issued }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to issue SIDH skill certificate";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
