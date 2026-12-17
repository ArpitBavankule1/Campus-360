import { NextResponse } from "next/server";
import { getOnosSummaryStats } from "@/lib/onos/onos-engine";

export async function GET() {
  try {
    const stats = getOnosSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ONOS summary stats" },
      { status: 500 }
    );
  }
}
