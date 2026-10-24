import { NextRequest, NextResponse } from "next/server";
import { getUbaGrants, addUbaGrant } from "@/lib/uba/uba-engine";

export async function GET() {
  try {
    const grants = getUbaGrants();
    return NextResponse.json({
      success: true,
      count: grants.length,
      data: grants,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch UBA grant allocations" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.scheme_category || !body.sanction_order_ref || !body.disbursed_amount_lakhs) {
      return NextResponse.json(
        { success: false, error: "Missing required grant sanction details" },
        { status: 400 }
      );
    }
    const created = addUbaGrant(body);
    return NextResponse.json({
      success: true,
      message: "UBA grant allocation registered in ledger",
      data: created,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to record grant allocation" },
      { status: 500 }
    );
  }
}
