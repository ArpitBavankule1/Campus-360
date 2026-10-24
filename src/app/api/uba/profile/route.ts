import { NextRequest, NextResponse } from "next/server";
import { getUbaProfile, updateUbaProfile } from "@/lib/uba/uba-engine";

export async function GET() {
  try {
    const profile = getUbaProfile();
    return NextResponse.json({
      success: true,
      data: profile,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch UBA institutional profile" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = updateUbaProfile(body);
    return NextResponse.json({
      success: true,
      message: "UBA institutional profile updated successfully",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to update UBA profile" },
      { status: 500 }
    );
  }
}
