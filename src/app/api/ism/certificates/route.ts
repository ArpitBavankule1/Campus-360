import { NextResponse } from "next/server";
import { getIsmCertificates, issueIsmCertificate } from "@/lib/ism/ism-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const scholarCode = searchParams.get("scholarCode") || undefined;

    const certs = getIsmCertificates({ scholarCode });
    return NextResponse.json({ success: true, data: certs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ISM silicon certificates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_code || !body.recipient_name || !body.certificate_type) {
      return NextResponse.json(
        { success: false, error: "Missing required ISM silicon certificate fields" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.recipient_name) || containsXSS(body.recipient_name)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const newCert = issueIsmCertificate({
      scholar_code: sanitizeInput(body.scholar_code, 64),
      recipient_name: sanitizeInput(body.recipient_name, 120),
      apaar_id: sanitizeInput(body.apaar_id || "APAAR-2026-662104", 64),
      certificate_type: body.certificate_type,
      foundry_node_certified: sanitizeInput(
        body.foundry_node_certified || "SCL Mohali 180nm CMOS MPW",
        100
      ),
    });

    return NextResponse.json({ success: true, data: newCert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to issue ISM silicon certificate" },
      { status: 400 }
    );
  }
}
