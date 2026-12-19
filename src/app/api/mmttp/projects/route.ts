import { NextResponse } from "next/server";
import { getMmttpProjects, createMmttpProject } from "@/lib/mmttp/mmttp-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const projects = getMmttpProjects({ query });
    return NextResponse.json({ success: true, data: projects });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch MMTTP pedagogy projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.project_title || !body.faculty_name || !body.department || !body.pedagogy_tool) {
      return NextResponse.json(
        { success: false, error: "Missing required pedagogy project fields" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.project_title) || containsXSS(body.project_title)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in pedagogy project" },
        { status: 400 }
      );
    }

    const newProj = createMmttpProject({
      project_title: sanitizeInput(body.project_title, 180),
      faculty_name: sanitizeInput(body.faculty_name, 120),
      department: sanitizeInput(body.department, 120),
      pedagogy_tool: sanitizeInput(body.pedagogy_tool, 140),
      peer_review_score: Number(body.peer_review_score ?? 92.5),
      adoption_status: body.adoption_status || "BoS Approved Pilot",
    });

    return NextResponse.json({ success: true, data: newProj }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to submit pedagogy project" },
      { status: 400 }
    );
  }
}
