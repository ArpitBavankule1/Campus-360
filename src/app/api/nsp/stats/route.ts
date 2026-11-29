import { NextResponse } from "next/server";
import { getNspSummaryStats } from "@/lib/nsp/nsp-engine";

export async function GET() {
  try {
    const stats = getNspSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NSP summary stats" },
      { status: 500 }
    );
  }
}
