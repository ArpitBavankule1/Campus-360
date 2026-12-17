import { NextResponse } from "next/server";
import {
  getOnosResearchers,
  registerOnosResearcher,
  toggleOnosRemoteAccess,
} from "@/lib/onos/onos-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { OnosDesignationRole } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const role = (searchParams.get("role") as OnosDesignationRole) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const researchers = getOnosResearchers({ role, query });
    return NextResponse.json({ success: true, data: researchers });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ONOS researchers" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_name || !body.department || !body.apaar_or_orcid_id || !body.email) {
      return NextResponse.json(
        { success: false, error: "Missing required researcher entitlement fields" },
        { status: 400 }
      );
    }
    const textValues = [body.scholar_name, body.department, body.apaar_or_orcid_id, body.email];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in researcher profile" },
        { status: 400 }
      );
    }

    const newResearcher = registerOnosResearcher({
      scholar_name: sanitizeInput(body.scholar_name, 120),
      designation_role: body.designation_role || "Ph.D. Research Scholar",
      department: sanitizeInput(body.department, 120),
      apaar_or_orcid_id: sanitizeInput(body.apaar_or_orcid_id, 64),
      email: sanitizeInput(body.email, 140),
      publishers_activated: Number(body.publishers_activated ?? 30),
      articles_downloaded: Number(body.articles_downloaded ?? 0),
      off_campus_remote_enabled: body.off_campus_remote_enabled ?? true,
      access_status: body.off_campus_remote_enabled === false ? "Campus IP Only" : "Active INFED Remote",
    });

    return NextResponse.json({ success: true, data: newResearcher }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to provision researcher entitlement" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.entitlement_id || typeof body.off_campus_remote_enabled !== "boolean") {
      return NextResponse.json(
        { success: false, error: "entitlement_id and off_campus_remote_enabled are required" },
        { status: 400 }
      );
    }
    const updated = toggleOnosRemoteAccess(body.entitlement_id, body.off_campus_remote_enabled);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Researcher entitlement not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update remote access" },
      { status: 400 }
    );
  }
}
