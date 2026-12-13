import { NextResponse } from "next/server";
import { getVlabsSummaryStats } from "@/lib/vlabs/vlabs-engine";

export async function GET() {
  try {
    const stats = getVlabsSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch Virtual Labs gateway statistics";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
