import { NextResponse } from "next/server";
import { getAnrfSummaryStats } from "@/lib/anrf/anrf-engine";

export async function GET() {
  try {
    const stats = getAnrfSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch ANRF gateway statistics";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
