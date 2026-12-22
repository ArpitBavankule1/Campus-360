import { NextResponse } from "next/server";
import {
  getIsmScholars,
  enrollIsmScholar,
  evaluateIsmScholar,
} from "@/lib/ism/ism-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IsmScholarTrack } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const track = (searchParams.get("track") as IsmScholarTrack) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const scholars = getIsmScholars({ track, query });
    return NextResponse.json({ success: true, data: scholars });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch C2S VLSI scholars" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_name || !body.department || !body.apaar_id || !body.specialization_domain) {
      return NextResponse.json(
        { success: false, error: "Missing required C2S VLSI scholar fields" },
        { status: 400 }
      );
    }
    const textValues = [body.scholar_name, body.department, body.apaar_id, body.specialization_domain];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in VLSI scholar profile" },
        { status: 400 }
      );
    }

    const created = enrollIsmScholar({
      scholar_name: sanitizeInput(body.scholar_name, 120),
      scholar_track: body.scholar_track || "C2S B.Tech VLSI Specialization Track",
      department: sanitizeInput(body.department, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      specialization_domain: sanitizeInput(body.specialization_domain, 180),
      monthly_stipend_inr: Number(body.monthly_stipend_inr ?? 18000),
      drc_lvs_clean_score: Number(body.drc_lvs_clean_score ?? 92),
      status: body.status || "Active Tape-Out Track",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to enroll C2S scholar" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_code) {
      return NextResponse.json(
        { success: false, error: "scholar_code is required" },
        { status: 400 }
      );
    }
    const updated = evaluateIsmScholar(body.scholar_code, body.status || "GDSII Sign-Off Verified");
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "C2S scholar record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update C2S scholar status" },
      { status: 400 }
    );
  }
}
