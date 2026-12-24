import { NextResponse } from "next/server";
import {
  getIsroScholars,
  enrollIsroScholar,
  evaluateIsroScholar,
} from "@/lib/isro/isro-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IsroScholarTrack } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const track = (searchParams.get("track") as IsroScholarTrack) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const scholars = getIsroScholars({ track, query });
    return NextResponse.json({ success: true, data: scholars });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ISRO SpaceTech scholars" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.scholar_name || !body.department || !body.apaar_id || !body.subsystem_focus) {
      return NextResponse.json(
        { success: false, error: "Missing required SpaceTech scholar fields" },
        { status: 400 }
      );
    }
    const textValues = [body.scholar_name, body.department, body.apaar_id, body.subsystem_focus];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in SpaceTech scholar profile" },
        { status: 400 }
      );
    }

    const created = enrollIsroScholar({
      scholar_name: sanitizeInput(body.scholar_name, 120),
      scholar_track: body.scholar_track || "IN-SPACe CubeSat GNC M.Tech Fellow",
      department: sanitizeInput(body.department, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      subsystem_focus: sanitizeInput(body.subsystem_focus, 180),
      monthly_stipend_inr: Number(body.monthly_stipend_inr ?? 28000),
      flight_readiness_score: Number(body.flight_readiness_score ?? 94),
      status: body.status || "Active SpaceTech Fellow",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to enroll SpaceTech scholar" },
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
    const updated = evaluateIsroScholar(body.scholar_code, body.status || "Thermovac & CDR Verified");
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "SpaceTech scholar record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to evaluate SpaceTech scholar" },
      { status: 400 }
    );
  }
}
