import { NextResponse } from "next/server";
import { getMmttpCertificates, issueMmttpCertificate } from "@/lib/mmttp/mmttp-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const traineeCode = searchParams.get("traineeCode") || undefined;

    const certs = getMmttpCertificates({ traineeCode });
    return NextResponse.json({ success: true, data: certs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch MMTTP certificates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.trainee_code || !body.faculty_name || !body.certificate_type) {
      return NextResponse.json(
        { success: false, error: "Missing required MMTTP certificate fields" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.faculty_name) || containsXSS(body.faculty_name)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const newCert = issueMmttpCertificate({
      trainee_code: sanitizeInput(body.trainee_code, 64),
      faculty_name: sanitizeInput(body.faculty_name, 120),
      vidwan_id: sanitizeInput(body.vidwan_id || "VIDWAN-188421", 64),
      program_title: sanitizeInput(body.program_title || "NEP 2020 Orientation & Sensitization", 180),
      certificate_type: body.certificate_type,
      grade: body.grade || "Grade A+",
      cas_hours_certified: Number(body.cas_hours_certified ?? 48),
    });

    return NextResponse.json({ success: true, data: newCert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to issue MMTTP CAS certificate" },
      { status: 400 }
    );
  }
}
