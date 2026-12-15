import { NextResponse } from "next/server";
import { getIksCourses, createIksCourse } from "@/lib/iks/iks-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IksDomain } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const domain = (searchParams.get("domain") as IksDomain) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const courses = getIksCourses({ domain, query });
    return NextResponse.json({ success: true, data: courses });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch IKS NEP courses";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.course_title || !body.faculty_lead) {
      return NextResponse.json(
        { success: false, error: "Missing required IKS course fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.course_title) ||
      containsXSS(body.course_title) ||
      containsSQLInjection(body.faculty_lead) ||
      containsXSS(body.faculty_lead)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in IKS course payload" },
        { status: 400 }
      );
    }

    const created = createIksCourse({
      course_code: body.course_code ? sanitizeInput(body.course_code, 32) : undefined,
      course_title: sanitizeInput(body.course_title, 180),
      iks_domain: body.iks_domain || "Computational Linguistics & Panini Grammar",
      nep_credit_category: body.nep_credit_category || "IKS Mandatory (AEC/VAC)",
      credits: ([2, 3, 4].includes(Number(body.credits)) ? Number(body.credits) : 2) as 2 | 3 | 4,
      semester_offered: sanitizeInput(body.semester_offered || "Sem III / IV", 32),
      enrolled_students: Number(body.enrolled_students ?? 60),
      faculty_lead: sanitizeInput(body.faculty_lead, 120),
      course_status: body.course_status || "Active Cohort",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create IKS course";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
