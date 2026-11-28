import { NextResponse } from "next/server";
import { getNssSummaryStats } from "@/lib/nss/nss-engine";

export async function GET() {
  try {
    const stats = getNssSummaryStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NSS summary stats" },
      { status: 500 }
    );
  }
}
