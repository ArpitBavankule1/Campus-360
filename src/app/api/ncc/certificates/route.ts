import { NextResponse } from "next/server";
import { getNccCertificates, issueNccCertificate } from "@/lib/ncc/ncc-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const regimentalNumber = searchParams.get("regimentalNumber") || undefined;

    const certs = getNccCertificates({ regimentalNumber });
    return NextResponse.json({ success: true, data: certs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NCC certificates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.regimental_number || !body.cadet_name || !body.certificate_type) {
      return NextResponse.json(
        { success: false, error: "Missing required NCC certificate fields" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.cadet_name) || containsXSS(body.cadet_name)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const newCert = issueNccCertificate({
      regimental_number: sanitizeInput(body.regimental_number, 64),
      cadet_name: sanitizeInput(body.cadet_name, 120),
      apaar_id: sanitizeInput(body.apaar_id || "APAAR-2026-000001", 64),
      certificate_type: body.certificate_type,
      exam_year: sanitizeInput(body.exam_year || "2026", 10),
      written_marks: Number(body.written_marks ?? 300),
      practical_drill_marks: Number(body.practical_drill_marks ?? 130),
    });
    return NextResponse.json({ success: true, data: newCert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to issue NCC certificate" },
      { status: 400 }
    );
  }
}
