import { NextResponse } from "next/server";
import { getIksInternships, enrollIksIntern, updateIksIntern } from "@/lib/iks/iks-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IksInternStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = (searchParams.get("status") as IksInternStatus) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const internships = getIksInternships({ status, query });
    return NextResponse.json({ success: true, data: internships });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch IKS internships";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_name || !body.apaar_id || !body.research_theme) {
      return NextResponse.json(
        { success: false, error: "Missing required IKS internship fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.scholar_name) ||
      containsXSS(body.scholar_name) ||
      containsSQLInjection(body.research_theme) ||
      containsXSS(body.research_theme)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in IKS internship payload" },
        { status: 400 }
      );
    }

    const created = enrollIksIntern({
      scholar_name: sanitizeInput(body.scholar_name, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      department: sanitizeInput(body.department || "Computer Science & Engineering", 120),
      research_theme: sanitizeInput(body.research_theme, 180),
      mentor_name: sanitizeInput(body.mentor_name || "Dr. Madhura A. Chitale", 120),
      stipend_monthly: Number(body.stipend_monthly ?? 12000),
      hours_logged: Number(body.hours_logged ?? 120),
      hours_required: Number(body.hours_required ?? 180),
      status: body.status || "Active Intern",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to enroll IKS intern";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.fellow_code) {
      return NextResponse.json(
        { success: false, error: "fellow_code is required" },
        { status: 400 }
      );
    }
    const updated = updateIksIntern(body.fellow_code, body);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "IKS intern fellow_code not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update IKS intern";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
