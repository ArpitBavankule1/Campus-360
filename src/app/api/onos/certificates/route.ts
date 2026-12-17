import { NextResponse } from "next/server";
import { getOnosCertificates, issueOnosCertificate } from "@/lib/onos/onos-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const entitlementId = searchParams.get("entitlementId") || undefined;

    const certs = getOnosCertificates({ entitlementId });
    return NextResponse.json({ success: true, data: certs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ONOS certificates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.entitlement_id || !body.holder_name || !body.certificate_type) {
      return NextResponse.json(
        { success: false, error: "Missing required ONOS certificate fields" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.holder_name) || containsXSS(body.holder_name)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const newCert = issueOnosCertificate({
      entitlement_id: sanitizeInput(body.entitlement_id, 64),
      holder_name: sanitizeInput(body.holder_name, 120),
      apaar_or_orcid_id: sanitizeInput(body.apaar_or_orcid_id || "ORCID-0000-0000-0000-0001", 64),
      certificate_type: body.certificate_type,
      downloads_certified: Number(body.downloads_certified ?? 250),
      apc_supported_inr: Number(body.apc_supported_inr ?? 0),
    });

    return NextResponse.json({ success: true, data: newCert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to issue ONOS certificate" },
      { status: 400 }
    );
  }
}
