import { NextRequest, NextResponse } from "next/server";
import { getUbaVillages, addUbaVillage, updateUbaVillage } from "@/lib/uba/uba-engine";

export async function GET() {
  try {
    const villages = getUbaVillages();
    return NextResponse.json({
      success: true,
      count: villages.length,
      data: villages,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch UBA adopted villages" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.village_name || !body.gram_panchayat || !body.district) {
      return NextResponse.json(
        { success: false, error: "Missing required village identification details" },
        { status: 400 }
      );
    }
    const created = addUbaVillage(body);
    return NextResponse.json({
      success: true,
      message: "Gram Panchayat adopted and recorded in UBA registry",
      data: created,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to create UBA adopted village record" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...patch } = body;
    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing village ID for update" },
        { status: 400 }
      );
    }
    const updated = updateUbaVillage(id, patch);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Village record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Village details updated successfully",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to update village record" },
      { status: 500 }
    );
  }
}
