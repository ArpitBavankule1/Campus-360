import { NextResponse } from "next/server";
import { getNssActivities, createNssActivity } from "@/lib/nss/nss-engine";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") as any;
    const query = searchParams.get("query") || undefined;

    const activities = getNssActivities({ category, query });
    return NextResponse.json({ success: true, data: activities });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NSS activities" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.category || !body.activity_date || !body.location) {
      return NextResponse.json(
        { success: false, error: "Missing required activity fields" },
        { status: 400 }
      );
    }
    const newAct = createNssActivity(body);
    return NextResponse.json({ success: true, data: newAct }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create NSS activity" },
      { status: 400 }
    );
  }
}
