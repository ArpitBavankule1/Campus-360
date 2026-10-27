import { NextResponse } from "next/server";
import { getSihSpocProfile, updateSihSpocProfile } from "@/lib/sih/sih-engine";

export async function GET() {
  try {
    const spoc = getSihSpocProfile();
    return NextResponse.json({ success: true, data: spoc });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch SIH SPOC profile", details: String(error) },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const updated = updateSihSpocProfile(body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update SIH SPOC profile", details: String(error) },
      { status: 400 }
    );
  }
}
