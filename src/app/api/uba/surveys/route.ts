import { NextRequest, NextResponse } from "next/server";
import { getUbaSurveys, addUbaSurvey } from "@/lib/uba/uba-engine";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const villageId = searchParams.get("villageId") || undefined;
    const surveys = getUbaSurveys(villageId);
    return NextResponse.json({
      success: true,
      count: surveys.length,
      data: surveys,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch UBA household surveys" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.family_head_name || !body.primary_occupation || !body.primary_community_need) {
      return NextResponse.json(
        { success: false, error: "Missing required household survey parameters" },
        { status: 400 }
      );
    }
    const created = addUbaSurvey(body);
    return NextResponse.json({
      success: true,
      message: "Household baseline survey logged and verified",
      data: created,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to record household survey" },
      { status: 500 }
    );
  }
}
