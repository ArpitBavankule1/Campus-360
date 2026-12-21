import { NextResponse } from "next/server";
import { getIndiaAiCertificates, issueIndiaAiCertificate } from "@/lib/indiaai/indiaai-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const fellowCode = searchParams.get("fellowCode") || undefined;

    const certs = getIndiaAiCertificates({ fellowCode });
    return NextResponse.json({ success: true, data: certs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch INDIAai certificates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.fellow_code || !body.recipient_name || !body.certificate_type) {
      return NextResponse.json(
        { success: false, error: "Missing required INDIAai certificate fields" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.recipient_name) || containsXSS(body.recipient_name)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const newCert = issueIndiaAiCertificate({
      fellow_code: sanitizeInput(body.fellow_code, 64),
      recipient_name: sanitizeInput(body.recipient_name, 120),
      apaar_id: sanitizeInput(body.apaar_id || "APAAR-2026-000001", 64),
      certificate_type: body.certificate_type,
      gpu_hours_certified: Number(body.gpu_hours_certified ?? 1500),
    });

    return NextResponse.json({ success: true, data: newCert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to issue INDIAai certificate" },
      { status: 400 }
    );
  }
}
