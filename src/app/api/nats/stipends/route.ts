import { NextRequest, NextResponse } from "next/server";
import { getNatsDisbursements, addNatsDisbursement } from "@/lib/nats/nats-engine";

export async function GET() {
  try {
    const disbursements = getNatsDisbursements();
    return NextResponse.json({
      success: true,
      count: disbursements.length,
      data: disbursements,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NATS stipend disbursements" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.pay_month_year || !body.total_stipend_claimed) {
      return NextResponse.json(
        { success: false, error: "Missing required stipend claim details (pay_month_year, total_stipend_claimed)" },
        { status: 400 }
      );
    }
    const created = addNatsDisbursement(body);
    return NextResponse.json({
      success: true,
      message: "Monthly stipend claim and DBT invoice recorded successfully",
      data: created,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to create NATS stipend disbursement record" },
      { status: 500 }
    );
  }
}
