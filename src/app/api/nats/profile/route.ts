import { NextRequest, NextResponse } from "next/server";
import { getNatsProfile, updateNatsProfile } from "@/lib/nats/nats-engine";

export async function GET() {
  try {
    const profile = getNatsProfile();
    return NextResponse.json({
      success: true,
      data: profile,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NATS institutional profile" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = updateNatsProfile(body);
    return NextResponse.json({
      success: true,
      message: "NATS institutional profile updated successfully",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to update NATS profile" },
      { status: 500 }
    );
  }
}
