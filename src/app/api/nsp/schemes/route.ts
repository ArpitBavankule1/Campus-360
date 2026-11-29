import { NextResponse } from "next/server";
import { getNspSchemes, createNspScheme } from "@/lib/nsp/nsp-engine";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") as any;
    const query = searchParams.get("query") || undefined;

    const schemes = getNspSchemes({ category, query });
    return NextResponse.json({ success: true, data: schemes });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NSP schemes" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.scheme_name || !body.ministry_department || !body.category || !body.annual_grant_per_student) {
      return NextResponse.json(
        { success: false, error: "Missing required scholarship scheme fields" },
        { status: 400 }
      );
    }
    const newScheme = createNspScheme(body);
    return NextResponse.json({ success: true, data: newScheme }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create NSP scheme" },
      { status: 400 }
    );
  }
}
