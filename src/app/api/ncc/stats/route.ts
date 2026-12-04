import { NextResponse } from "next/server";
import { getNccSummaryStats } from "@/lib/ncc/ncc-engine";

export async function GET() {
  try {
    const stats = getNccSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NCC summary stats" },
      { status: 500 }
    );
  }
}
