import { NextResponse } from "next/server";
import { getNqmCertificates, issueNqmCertificate } from "@/lib/nqm/nqm-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const scholarCode = searchParams.get("scholarCode") || undefined;

    const certs = getNqmCertificates({ scholarCode });
    return NextResponse.json({ success: true, data: certs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NQM quantum certificates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_code || !body.recipient_name || !body.certificate_type) {
      return NextResponse.json(
        { success: false, error: "Missing required NQM quantum certificate fields" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.recipient_name) || containsXSS(body.recipient_name)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const newCert = issueNqmCertificate({
      scholar_code: sanitizeInput(body.scholar_code, 64),
      recipient_name: sanitizeInput(body.recipient_name, 120),
      apaar_id: sanitizeInput(body.apaar_id || "APAAR-2026-884120", 64),
      certificate_type: body.certificate_type,
      qubits_certified: Number(body.qubits_certified ?? 24),
    });

    return NextResponse.json({ success: true, data: newCert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to issue NQM certificate" },
      { status: 400 }
    );
  }
}
