import { NextResponse } from "next/server";
import { getNspApplications, createNspApplication, updateNspApplicationStage } from "@/lib/nsp/nsp-engine";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const stage = searchParams.get("stage") as any;
    const schemeCode = searchParams.get("schemeCode") || undefined;
    const query = searchParams.get("query") || undefined;

    const applications = getNspApplications({ stage, schemeCode, query });
    return NextResponse.json({ success: true, data: applications });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NSP applications" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.student_name || !body.roll_number || !body.scheme_code || !body.parental_annual_income) {
      return NextResponse.json(
        { success: false, error: "Missing required application fields" },
        { status: 400 }
      );
    }
    const newApp = createNspApplication(body);
    return NextResponse.json({ success: true, data: newApp }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create NSP application" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.application_id || !body.verification_stage) {
      return NextResponse.json(
        { success: false, error: "application_id and verification_stage are required" },
        { status: 400 }
      );
    }
    const updated = updateNspApplicationStage(body.application_id, body.verification_stage);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Application not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update verification stage" },
      { status: 400 }
    );
  }
}
