import { NextResponse } from "next/server";
import { getIsmLabProfile, updateIsmLabProfile } from "@/lib/ism/ism-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET() {
  try {
    const lab = getIsmLabProfile();
    return NextResponse.json({ success: true, data: lab });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ISM C2S lab profile" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const textValues = [body.chief_investigator_name, body.mentor_hub_institution, body.college_name].filter(Boolean);
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in ISM lab update" },
        { status: 400 }
      );
    }
    const updated = updateIsmLabProfile({
      ...(body.chief_investigator_name
        ? { chief_investigator_name: sanitizeInput(body.chief_investigator_name, 120) }
        : {}),
      ...(body.lab_status ? { lab_status: body.lab_status } : {}),
    });
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update ISM C2S lab profile" },
      { status: 400 }
    );
  }
}

export async function PUT(req: Request) {
  return PATCH(req);
}
