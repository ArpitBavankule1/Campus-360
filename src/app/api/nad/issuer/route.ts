import { NextResponse } from "next/server";
import { getNadIssuer, updateNadIssuer } from "@/lib/nad/nad-engine";
import { containsSQLInjection, containsXSS } from "@/lib/security/sanitize";

export async function GET() {
  try {
    const issuer = getNadIssuer();
    return NextResponse.json({ success: true, data: issuer });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NAD issuer profile" },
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
    const updated = updateNadIssuer(body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update NAD issuer profile" },
      { status: 400 }
    );
  }
}

export async function PUT(req: Request) {
  return PATCH(req);
}
