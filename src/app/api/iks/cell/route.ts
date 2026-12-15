import { NextResponse } from "next/server";
import { getIksCell, updateIksCell } from "@/lib/iks/iks-engine";
import { containsSQLInjection, containsXSS } from "@/lib/security/sanitize";

export async function GET() {
  try {
    const cell = getIksCell();
    return NextResponse.json({ success: true, data: cell });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch IKS nodal cell";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const rawValues = Object.values(body).filter((v): v is string => typeof v === "string");
    if (rawValues.some((v) => containsSQLInjection(v) || containsXSS(v))) {
      return NextResponse.json(
        { success: false, error: "Invalid security payload detected" },
        { status: 400 }
      );
    }
    const updated = updateIksCell(body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update IKS nodal cell";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function PUT(req: Request) {
  return PATCH(req);
}
