import { NextResponse } from "next/server";
import {
  getMmttpTrainees,
  enrollMmttpTrainee,
  certifyMmttpTrainee,
} from "@/lib/mmttp/mmttp-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { MmttpCompletionStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = (searchParams.get("status") as MmttpCompletionStatus) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const trainees = getMmttpTrainees({ status, query });
    return NextResponse.json({ success: true, data: trainees });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch MMTTP faculty trainees" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.faculty_name || !body.department || !body.orcid_or_vidwan_id || !body.program_code) {
      return NextResponse.json(
        { success: false, error: "Missing required faculty trainee fields" },
        { status: 400 }
      );
    }
    const textValues = [body.faculty_name, body.department, body.orcid_or_vidwan_id];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in trainee profile" },
        { status: 400 }
      );
    }

    const newTrainee = enrollMmttpTrainee({
      faculty_name: sanitizeInput(body.faculty_name, 120),
      designation: sanitizeInput(body.designation || "Assistant Professor", 80),
      department: sanitizeInput(body.department, 120),
      orcid_or_vidwan_id: sanitizeInput(body.orcid_or_vidwan_id, 64),
      program_code: sanitizeInput(body.program_code, 64),
      program_title: sanitizeInput(
        body.program_title || "NEP 2020 Orientation & Sensitization",
        180
      ),
      attendance_pct: Number(body.attendance_pct ?? 92),
      mcq_assessment_score: Number(body.mcq_assessment_score ?? 88),
      capstone_pedagogy_submitted: body.capstone_pedagogy_submitted ?? true,
      completion_status: body.completion_status || "In Training",
    });

    return NextResponse.json({ success: true, data: newTrainee }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to enroll faculty trainee" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.trainee_code) {
      return NextResponse.json(
        { success: false, error: "trainee_code is required" },
        { status: 400 }
      );
    }
    const updated = certifyMmttpTrainee(
      body.trainee_code,
      body.completion_status || "CAS Certified"
    );
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Faculty trainee record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update trainee certification" },
      { status: 400 }
    );
  }
}
