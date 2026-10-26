import { NextResponse } from "next/server";
import { getNdliClubProfile, updateNdliClubProfile } from "@/lib/ndli/ndli-engine";

export async function GET() {
  try {
    const club = getNdliClubProfile();
    return NextResponse.json({ success: true, data: club });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NDLI club profile", details: String(error) },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const updated = updateNdliClubProfile(body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update NDLI club profile", details: String(error) },
      { status: 400 }
    );
  }
}
