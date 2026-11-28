import { NextResponse } from "next/server";
import { getNssSpecialCamps, createNssSpecialCamp } from "@/lib/nss/nss-engine";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") as any;
    const adoptedVillage = searchParams.get("adoptedVillage") || undefined;

    const camps = getNssSpecialCamps({ status, adoptedVillage });
    return NextResponse.json({ success: true, data: camps });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NSS special camps" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.camp_title || !body.adopted_village || !body.start_date || !body.end_date) {
      return NextResponse.json(
        { success: false, error: "Missing required camp fields" },
        { status: 400 }
      );
    }
    const newCamp = createNssSpecialCamp(body);
    return NextResponse.json({ success: true, data: newCamp }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create NSS special camp" },
      { status: 400 }
    );
  }
}
