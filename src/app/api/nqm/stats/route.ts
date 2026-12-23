import { NextResponse } from "next/server";
import { getNqmSummaryStats } from "@/lib/nqm/nqm-engine";

export async function GET() {
  try {
    const stats = getNqmSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NQM gateway telemetry" },
      { status: 500 }
    );
  }
}
