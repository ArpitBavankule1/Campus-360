import { NextResponse } from "next/server";
import { getNssUnitProfile, updateNssUnitProfile } from "@/lib/nss/nss-engine";

export async function GET() {
  try {
    const unit = getNssUnitProfile();
    return NextResponse.json({ success: true, data: unit });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NSS unit profile" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const updated = updateNssUnitProfile(body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update NSS unit profile" },
      { status: 400 }
    );
  }
}
