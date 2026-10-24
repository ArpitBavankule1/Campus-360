import { NextResponse } from "next/server";
import { getUbaSummaryStats } from "@/lib/uba/uba-engine";

export async function GET() {
  try {
    const stats = getUbaSummaryStats();
    return NextResponse.json({
      success: true,
      data: stats,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to generate UBA summary statistics" },
      { status: 500 }
    );
  }
}
