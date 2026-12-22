import { NextResponse } from "next/server";
import { getIsmSummaryStats } from "@/lib/ism/ism-engine";

export async function GET() {
  try {
    const stats = getIsmSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ISM C2S gateway telemetry" },
      { status: 500 }
    );
  }
}
