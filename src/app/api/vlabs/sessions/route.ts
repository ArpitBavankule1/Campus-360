import { NextResponse } from "next/server";
import { getVlabsSessions, logVlabsSession, updateVlabsSession } from "@/lib/vlabs/vlabs-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { VlabsSessionStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const experimentCode = sanitizeInput(searchParams.get("experimentCode") || "", 32) || undefined;
    const status = (searchParams.get("status") as VlabsSessionStatus) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const sessions = getVlabsSessions({ experimentCode, status, query });
    return NextResponse.json({ success: true, data: sessions });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch Virtual Labs sessions";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.student_name || !body.apaar_id || !body.department) {
      return NextResponse.json(
        { success: false, error: "Missing required simulation session fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.student_name) ||
      containsXSS(body.student_name) ||
      containsSQLInjection(body.apaar_id)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in simulation session payload" },
        { status: 400 }
      );
    }

    const created = logVlabsSession({
      student_name: sanitizeInput(body.student_name, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      department: sanitizeInput(body.department, 120),
      academic_year: body.academic_year || "3rd Year",
      experiment_code: sanitizeInput(body.experiment_code || "CSE-VL-402", 32),
      experiment_title: sanitizeInput(
        body.experiment_title || "Dynamic Red-Black Tree & Dijkstra Pathfinding Visualizer",
        180
      ),
      pre_lab_score: Number(body.pre_lab_score ?? 88),
      simulation_progress_pct: Number(body.simulation_progress_pct ?? 100),
      post_lab_viva_score: Number(body.post_lab_viva_score ?? 92),
      duration_minutes: Number(body.duration_minutes ?? 40),
      status: body.status || "Report Submitted",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to log Virtual Labs session";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.session_token) {
      return NextResponse.json(
        { success: false, error: "session_token is required" },
        { status: 400 }
      );
    }
    const updated = updateVlabsSession(body.session_token, body);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Simulation session token not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update Virtual Labs session";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
