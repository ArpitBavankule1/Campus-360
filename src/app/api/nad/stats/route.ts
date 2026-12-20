import { NextResponse } from "next/server";
import { getNadSummaryStats } from "@/lib/nad/nad-engine";

export async function GET() {
  try {
    const stats = getNadSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NAD summary stats" },
      { status: 500 }
    );
  }
}
