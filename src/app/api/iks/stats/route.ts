import { NextResponse } from "next/server";
import { getIksSummaryStats } from "@/lib/iks/iks-engine";

export async function GET() {
  try {
    const stats = getIksSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch IKS gateway statistics";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
