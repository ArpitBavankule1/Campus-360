import { NextResponse } from "next/server";
import { getSidhCourses, createSidhCourse } from "@/lib/sidh/sidh-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { SidhNsqfLevel, SidhSectorCouncil } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sectorCouncil = (searchParams.get("sectorCouncil") as SidhSectorCouncil) || undefined;
    const nsqfLevel = (searchParams.get("nsqfLevel") as SidhNsqfLevel) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const courses = getSidhCourses({ sectorCouncil, nsqfLevel, query });
    return NextResponse.json({ success: true, data: courses });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch SIDH NSQF courses";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.course_title || !body.lead_trainer_name) {
      return NextResponse.json(
        { success: false, error: "Missing required NSQF course fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.course_title) ||
      containsXSS(body.course_title) ||
      containsSQLInjection(body.lead_trainer_name) ||
      containsXSS(body.lead_trainer_name)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in NSQF course payload" },
        { status: 400 }
      );
    }

    const created = createSidhCourse({
      qp_code: body.qp_code ? sanitizeInput(body.qp_code, 32) : undefined,
      course_title: sanitizeInput(body.course_title, 160),
      sector_council: body.sector_council || "IT-ITeS Sector Skill Council NASSCOM",
      scheme_type: body.scheme_type || "PMKVY 4.0 (Skill Hub)",
      nsqf_level: body.nsqf_level || "Level 5.5",
      theory_hours: Number(body.theory_hours ?? 90),
      practical_ojt_hours: Number(body.practical_ojt_hours ?? 150),
      abc_credits: ([2, 3, 4, 6].includes(Number(body.abc_credits)) ? Number(body.abc_credits) : 4) as 2 | 3 | 4 | 6,
      enrolled_learners: Number(body.enrolled_learners ?? 30),
      lead_trainer_name: sanitizeInput(body.lead_trainer_name, 120),
      batch_status: body.batch_status || "Active Cohort",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create SIDH NSQF course";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
