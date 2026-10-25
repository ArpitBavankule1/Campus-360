import { NextResponse } from "next/server";
import { getNatsSummaryStats } from "@/lib/nats/nats-engine";

export async function GET() {
  try {
    const stats = getNatsSummaryStats();
    return NextResponse.json({
      success: true,
      data: stats,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to generate NATS gateway summary stats" },
      { status: 500 }
    );
  }
}
