import { NextResponse } from "next/server";
import { getIndiaAiNode, updateIndiaAiNode } from "@/lib/indiaai/indiaai-engine";
import { containsSQLInjection, containsXSS } from "@/lib/security/sanitize";

export async function GET() {
  try {
    const node = getIndiaAiNode();
    return NextResponse.json({ success: true, data: node });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch INDIAai node profile" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const rawValues = Object.values(body).filter((v) => typeof v === "string") as string[];
    if (rawValues.some((v) => containsSQLInjection(v) || containsXSS(v))) {
      return NextResponse.json(
        { success: false, error: "Unsafe input pattern detected" },
        { status: 400 }
      );
    }
    const updated = updateIndiaAiNode(body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update INDIAai node profile" },
      { status: 400 }
    );
  }
}

export async function PUT(req: Request) {
  return PATCH(req);
}
