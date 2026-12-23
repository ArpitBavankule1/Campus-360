import { NextResponse } from "next/server";
import { getNqmSpoke, updateNqmSpoke } from "@/lib/nqm/nqm-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET() {
  try {
    const spoke = getNqmSpoke();
    return NextResponse.json({ success: true, data: spoke });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NQM spoke profile" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const textValues = [body.principal_coordinator_name, body.nodal_mentor_hub, body.college_name].filter(Boolean);
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in NQM spoke update" },
        { status: 400 }
      );
    }
    const updated = updateNqmSpoke({
      ...(body.principal_coordinator_name
        ? { principal_coordinator_name: sanitizeInput(body.principal_coordinator_name, 120) }
        : {}),
      ...(body.spoke_status ? { spoke_status: body.spoke_status } : {}),
    });
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update NQM spoke profile" },
      { status: 400 }
    );
  }
}

export async function PUT(req: Request) {
  return PATCH(req);
}
