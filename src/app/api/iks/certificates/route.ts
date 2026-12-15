import { NextResponse } from "next/server";
import { getIksCertificates, issueIksCertificate } from "@/lib/iks/iks-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const scholarCode = sanitizeInput(searchParams.get("scholarCode") || "", 64) || undefined;
    const certs = getIksCertificates({ scholarCode });
    return NextResponse.json({ success: true, data: certs });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch IKS certificates";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_code || !body.recipient_name || !body.apaar_id) {
      return NextResponse.json(
        { success: false, error: "Missing required IKS heritage certificate fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.recipient_name) ||
      containsXSS(body.recipient_name) ||
      containsSQLInjection(body.scholar_code)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const issued = issueIksCertificate({
      scholar_code: sanitizeInput(body.scholar_code, 64),
      recipient_name: sanitizeInput(body.recipient_name, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      course_or_project: sanitizeInput(
        body.course_or_project || "Panini Ashtadhyayi & Formal Computational Grammar",
        180
      ),
      iks_domain: sanitizeInput(body.iks_domain || "Computational Linguistics & Panini Grammar", 120),
      credits_awarded: Number(body.credits_awarded ?? 3),
      score_pct: Number(body.score_pct ?? 94),
    });

    return NextResponse.json({ success: true, data: issued }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to issue IKS certificate";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
