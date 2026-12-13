import { NextResponse } from "next/server";
import { getVlabsCenter, updateVlabsCenter } from "@/lib/vlabs/vlabs-engine";
import { containsSQLInjection, containsXSS } from "@/lib/security/sanitize";

export async function GET() {
  try {
    const center = getVlabsCenter();
    return NextResponse.json({ success: true, data: center });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch Virtual Labs nodal center";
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
    const updated = updateVlabsCenter(body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update Virtual Labs nodal center";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function PUT(req: Request) {
  return PATCH(req);
}
