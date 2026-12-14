import { NextResponse } from "next/server";
import { getAnrfCertificates, issueAnrfCertificate } from "@/lib/anrf/anrf-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const referenceId = sanitizeInput(searchParams.get("referenceId") || "", 64) || undefined;
    const certs = getAnrfCertificates({ referenceId });
    return NextResponse.json({ success: true, data: certs });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch ANRF sanction certificates";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.reference_id || !body.recipient_name || !body.apaar_id) {
      return NextResponse.json(
        { success: false, error: "Missing required ANRF sanction certificate fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.recipient_name) ||
      containsXSS(body.recipient_name) ||
      containsSQLInjection(body.reference_id)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const issued = issueAnrfCertificate({
      reference_id: sanitizeInput(body.reference_id, 64),
      recipient_name: sanitizeInput(body.recipient_name, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      order_type: body.order_type || "ANRF Grant Sanction Order",
      sanctioned_amount_lakhs: Number(body.sanctioned_amount_lakhs ?? 150),
      audit_score: Number(body.audit_score ?? 98.5),
    });

    return NextResponse.json({ success: true, data: issued }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to issue ANRF sanction certificate";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
