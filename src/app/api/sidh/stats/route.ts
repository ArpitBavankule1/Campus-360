import { NextResponse } from "next/server";
import { getSidhSummaryStats } from "@/lib/sidh/sidh-engine";

export async function GET() {
  try {
    const stats = getSidhSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch SIDH gateway statistics";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
