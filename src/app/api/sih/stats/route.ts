import { NextResponse } from "next/server";
import { getSihSummaryStats } from "@/lib/sih/sih-engine";

export async function GET() {
  try {
    const stats = getSihSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch SIH summary stats", details: String(error) },
      { status: 500 }
    );
  }
}
