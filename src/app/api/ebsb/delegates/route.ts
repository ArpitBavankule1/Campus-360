import { NextResponse } from "next/server";
import {
  getEbsbDelegates,
  enrollEbsbDelegate,
  updateEbsbDelegateStatus,
} from "@/lib/ebsb/ebsb-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { EbsbDelegateRole } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const role = (searchParams.get("role") as EbsbDelegateRole) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const delegates = getEbsbDelegates({ role, query });
    return NextResponse.json({ success: true, data: delegates });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch Yuva Sangam delegates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.full_name || !body.department || !body.apaar_id || !body.host_institution) {
      return NextResponse.json(
        { success: false, error: "Missing required Yuva Sangam delegate fields" },
        { status: 400 }
      );
    }
    const textValues = [body.full_name, body.department, body.apaar_id, body.host_institution];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in delegate submission" },
        { status: 400 }
      );
    }

    const newDel = enrollEbsbDelegate({
      full_name: sanitizeInput(body.full_name, 120),
      delegate_role: body.delegate_role || "Student Youth Delegate",
      department: sanitizeInput(body.department, 120),
      academic_year: body.academic_year || "2nd Year",
      apaar_id: sanitizeInput(body.apaar_id, 64),
      host_institution: sanitizeInput(body.host_institution, 150),
      immersion_cohort: sanitizeInput(body.immersion_cohort || "Yuva Sangam Phase-V (MH -> Odisha)", 120),
      days_completed: Number(body.days_completed ?? 7),
      paryatan_sites_visited: Number(body.paryatan_sites_visited ?? 6),
      selection_status: body.selection_status || "Selected Final Cohort",
    });

    return NextResponse.json({ success: true, data: newDel }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to nominate delegate" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.delegate_code || !body.selection_status) {
      return NextResponse.json(
        { success: false, error: "delegate_code and selection_status are required" },
        { status: 400 }
      );
    }
    const updated = updateEbsbDelegateStatus(body.delegate_code, body.selection_status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Delegate record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update delegate status" },
      { status: 400 }
    );
  }
}
