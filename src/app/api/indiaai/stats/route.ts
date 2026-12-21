import { NextResponse } from "next/server";
import { getIndiaAiSummaryStats } from "@/lib/indiaai/indiaai-engine";

export async function GET() {
  try {
    const stats = getIndiaAiSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch INDIAai summary stats" },
      { status: 500 }
    );
  }
}
