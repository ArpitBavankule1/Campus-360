import { NextResponse } from "next/server";
import {
  getNqmQkdLinks,
  provisionNqmQkdLink,
  updateNqmQkdLinkStatus,
} from "@/lib/nqm/nqm-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { NqmQkdProtocol } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const protocol = (searchParams.get("protocol") as NqmQkdProtocol) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const links = getNqmQkdLinks({ protocol, query });
    return NextResponse.json({ success: true, data: links });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch QKD testbed links" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.corridor_name || !body.qkd_protocol) {
      return NextResponse.json(
        { success: false, error: "corridor_name and qkd_protocol are required" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.corridor_name) || containsXSS(body.corridor_name)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in QKD corridor configuration" },
        { status: 400 }
      );
    }

    const created = provisionNqmQkdLink({
      corridor_name: sanitizeInput(body.corridor_name, 160),
      qkd_protocol: body.qkd_protocol,
      optical_distance_km: Number(body.optical_distance_km ?? 20),
      secret_key_rate_kbps: Number(body.secret_key_rate_kbps ?? 18.5),
      qber_pct: Number(body.qber_pct ?? 1.35),
      link_status: body.link_status || "Entangled Link Locked",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to provision QKD link" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.link_code || !body.link_status) {
      return NextResponse.json(
        { success: false, error: "link_code and link_status are required" },
        { status: 400 }
      );
    }
    const updated = updateNqmQkdLinkStatus(body.link_code, body.link_status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "QKD link code not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update QKD link status" },
      { status: 400 }
    );
  }
}
