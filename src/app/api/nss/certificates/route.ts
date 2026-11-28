import { NextResponse } from "next/server";
import { getNssCertificates, createNssCertificate } from "@/lib/nss/nss-engine";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") as any;
    const volunteerCode = searchParams.get("volunteerCode") || undefined;

    const certs = getNssCertificates({ type, volunteerCode });
    return NextResponse.json({ success: true, data: certs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NSS certificates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.volunteer_code || !body.volunteer_name || !body.certificate_type) {
      return NextResponse.json(
        { success: false, error: "Missing required certificate issuance fields" },
        { status: 400 }
      );
    }
    const newCert = createNssCertificate(body);
    return NextResponse.json({ success: true, data: newCert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to issue NSS certificate" },
      { status: 400 }
    );
  }
}
