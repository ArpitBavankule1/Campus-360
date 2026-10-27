import { NextResponse } from "next/server";
import { getSihProblemStatements, createSihProblemStatement } from "@/lib/sih/sih-engine";
import { SihCategory, SihTheme } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = (searchParams.get("category") as SihCategory) || undefined;
    const theme = (searchParams.get("theme") as SihTheme) || undefined;
    const query = searchParams.get("q") || undefined;

    const statements = getSihProblemStatements({ category, theme, query });
    return NextResponse.json({ success: true, count: statements.length, data: statements });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch SIH problem statements", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.description || !body.category || !body.theme || !body.organization) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: title, description, category, theme, organization" },
        { status: 400 }
      );
    }
    const ps = createSihProblemStatement({
      title: body.title,
      description: body.description,
      category: body.category,
      theme: body.theme,
      organization: body.organization,
      difficulty: body.difficulty || "Student Standard",
      is_active: body.is_active ?? true,
      submission_deadline: body.submission_deadline || new Date(Date.now() + 30 * 86400000).toISOString(),
    });
    return NextResponse.json({ success: true, data: ps }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create SIH problem statement", details: String(error) },
      { status: 400 }
    );
  }
}
