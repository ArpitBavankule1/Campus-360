import { NextResponse } from "next/server";
import { getIsroCell, updateIsroCell } from "@/lib/isro/isro-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET() {
  try {
    const cell = getIsroCell();
    return NextResponse.json({ success: true, data: cell });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ISRO S-TIC cell profile" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const textValues = [body.principal_investigator_name, body.nodal_isro_center, body.college_name].filter(Boolean);
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in ISRO cell update" },
        { status: 400 }
      );
    }
    const updated = updateIsroCell({
      ...(body.principal_investigator_name
        ? { principal_investigator_name: sanitizeInput(body.principal_investigator_name, 120) }
        : {}),
      ...(body.cell_status ? { cell_status: body.cell_status } : {}),
    });
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update ISRO S-TIC cell profile" },
      { status: 400 }
    );
  }
}

export async function PUT(req: Request) {
  return PATCH(req);
}
