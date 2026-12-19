import { NextResponse } from "next/server";
import { getMmttpSummaryStats } from "@/lib/mmttp/mmttp-engine";

export async function GET() {
  try {
    const stats = getMmttpSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch MMTTP summary stats" },
      { status: 500 }
    );
  }
}
