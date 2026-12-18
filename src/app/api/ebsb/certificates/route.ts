import { NextResponse } from "next/server";
import { getEbsbCertificates, issueEbsbCertificate } from "@/lib/ebsb/ebsb-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const delegateCode = searchParams.get("delegateCode") || undefined;

    const certs = getEbsbCertificates({ delegateCode });
    return NextResponse.json({ success: true, data: certs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch EBSB certificates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.delegate_code || !body.recipient_name || !body.certificate_type) {
      return NextResponse.json(
        { success: false, error: "Missing required EBSB certificate fields" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.recipient_name) || containsXSS(body.recipient_name)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const newCert = issueEbsbCertificate({
      delegate_code: sanitizeInput(body.delegate_code, 64),
      recipient_name: sanitizeInput(body.recipient_name, 120),
      apaar_id: sanitizeInput(body.apaar_id || "APAAR-2026-000001", 64),
      certificate_type: body.certificate_type,
      paired_state: sanitizeInput(body.paired_state || "Odisha", 64),
      immersion_hours: Number(body.immersion_hours ?? 60),
    });

    return NextResponse.json({ success: true, data: newCert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to issue EBSB certificate" },
      { status: 400 }
    );
  }
}
