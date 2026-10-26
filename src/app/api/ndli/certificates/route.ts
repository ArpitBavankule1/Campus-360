import { NextResponse } from "next/server";
import { getNdliCertificates, createNdliCertificate } from "@/lib/ndli/ndli-engine";
import { NdliCertificateType } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const ndli_user_id = searchParams.get("user_id") || undefined;
    const type = (searchParams.get("type") as NdliCertificateType) || undefined;

    const certs = getNdliCertificates({ ndli_user_id, type });
    return NextResponse.json({ success: true, count: certs.length, data: certs });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NDLI certificates", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.recipient_name || !body.ndli_user_id || !body.certificate_type || !body.event_title) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: recipient_name, ndli_user_id, certificate_type, event_title" },
        { status: 400 }
      );
    }
    const cert = createNdliCertificate({
      recipient_name: body.recipient_name,
      ndli_user_id: body.ndli_user_id,
      certificate_type: body.certificate_type,
      event_title: body.event_title,
      is_revoked: false,
    });
    return NextResponse.json({ success: true, data: cert }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to issue NDLI certificate", details: String(error) },
      { status: 400 }
    );
  }
}
