import { NextResponse } from "next/server";
import { getNdliSummaryStats } from "@/lib/ndli/ndli-engine";

export async function GET() {
  try {
    const stats = getNdliSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NDLI summary statistics", details: String(error) },
      { status: 500 }
    );
  }
}
