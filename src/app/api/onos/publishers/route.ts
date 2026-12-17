import { NextResponse } from "next/server";
import { getOnosPublishers, addOnosPublisher } from "@/lib/onos/onos-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { OnosDisciplineDomain } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const domain = (searchParams.get("domain") as OnosDisciplineDomain) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const publishers = getOnosPublishers({ domain, query });
    return NextResponse.json({ success: true, data: publishers });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ONOS publisher consortia" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.publisher_name || !body.discipline_domain) {
      return NextResponse.json(
        { success: false, error: "publisher_name and discipline_domain are required" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.publisher_name) || containsXSS(body.publisher_name)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in publisher entry" },
        { status: 400 }
      );
    }

    const newPub = addOnosPublisher({
      publisher_name: sanitizeInput(body.publisher_name, 160),
      discipline_domain: body.discipline_domain,
      journals_included_count: Number(body.journals_included_count ?? 120),
      impact_factor_median: Number(body.impact_factor_median ?? 4.2),
      sso_access_method: sanitizeInput(body.sso_access_method || "INFED Shibboleth SSO + Campus IP", 120),
      full_text_downloads_ytd: Number(body.full_text_downloads_ytd ?? 0),
      portal_status: body.portal_status || "Live Consortia Access",
    });

    return NextResponse.json({ success: true, data: newPub }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to add publisher consortium" },
      { status: 400 }
    );
  }
}
