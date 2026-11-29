import { NextResponse } from "next/server";
import { getNspDisbursements, createNspDisbursement } from "@/lib/nsp/nsp-engine";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const pfmsStatus = searchParams.get("pfmsStatus") as any;

    const disbursements = getNspDisbursements({ pfmsStatus });
    return NextResponse.json({ success: true, data: disbursements });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch PFMS disbursements" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.application_id || !body.student_name || !body.disbursed_amount) {
      return NextResponse.json(
        { success: false, error: "Missing required disbursement fields" },
        { status: 400 }
      );
    }
    const newDbt = createNspDisbursement(body);
    return NextResponse.json({ success: true, data: newDbt }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to record PFMS disbursement" },
      { status: 400 }
    );
  }
}
