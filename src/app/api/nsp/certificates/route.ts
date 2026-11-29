import { NextResponse } from "next/server";
import { getNspCertificates, createNspCertificate } from "@/lib/nsp/nsp-engine";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const applicationId = searchParams.get("applicationId") || undefined;

    const certs = getNspCertificates({ applicationId });
    return NextResponse.json({ success: true, data: certs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NSP certificates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.application_id || !body.student_name || !body.scheme_name) {
      return NextResponse.json(
        { success: false, error: "Missing required certificate fields" },
        { status: 400 }
      );
    }
    const newCert = createNspCertificate(body);
    return NextResponse.json({ success: true, data: newCert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create NSP certificate" },
      { status: 400 }
    );
  }
}
