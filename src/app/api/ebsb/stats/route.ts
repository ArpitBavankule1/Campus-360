import { NextResponse } from "next/server";
import { getEbsbSummaryStats } from "@/lib/ebsb/ebsb-engine";

export async function GET() {
  try {
    const stats = getEbsbSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch EBSB summary stats" },
      { status: 500 }
    );
  }
}
