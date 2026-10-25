import { NextRequest, NextResponse } from "next/server";
import { getNatsContracts, addNatsContract, updateNatsContract } from "@/lib/nats/nats-engine";

export async function GET() {
  try {
    const contracts = getNatsContracts();
    return NextResponse.json({
      success: true,
      count: contracts.length,
      data: contracts,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NATS apprenticeship contracts" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.establishment_name || !body.training_discipline) {
      return NextResponse.json(
        { success: false, error: "Missing required contract fields (establishment_name, training_discipline)" },
        { status: 400 }
      );
    }
    const created = addNatsContract(body);
    return NextResponse.json({
      success: true,
      message: "Apprenticeship contract registered with BOAT successfully",
      data: created,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to create NATS apprenticeship contract" },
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
        { success: false, error: "Missing contract ID for update" },
        { status: 400 }
      );
    }
    const updated = updateNatsContract(id, patch);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Contract record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Contract updated successfully",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to update NATS contract" },
      { status: 500 }
    );
  }
}
