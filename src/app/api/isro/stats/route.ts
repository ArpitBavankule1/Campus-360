import { NextResponse } from "next/server";
import { getIsroSummaryStats } from "@/lib/isro/isro-engine";

export async function GET() {
  try {
    const stats = getIsroSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ISRO IN-SPACe telemetry" },
      { status: 500 }
    );
  }
}
