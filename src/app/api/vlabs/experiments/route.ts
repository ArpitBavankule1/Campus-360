import { NextResponse } from "next/server";
import { getVlabsExperiments, createVlabsExperiment } from "@/lib/vlabs/vlabs-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { VlabsDiscipline, VlabsSimulationEngine } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const discipline = (searchParams.get("discipline") as VlabsDiscipline) || undefined;
    const engine = (searchParams.get("engine") as VlabsSimulationEngine) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const experiments = getVlabsExperiments({ discipline, engine, query });
    return NextResponse.json({ success: true, data: experiments });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch Virtual Labs experiments";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.developing_institute) {
      return NextResponse.json(
        { success: false, error: "Missing required Virtual Labs experiment fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.title) ||
      containsXSS(body.title) ||
      containsSQLInjection(body.developing_institute) ||
      containsXSS(body.developing_institute)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in experiment payload" },
        { status: 400 }
      );
    }

    const created = createVlabsExperiment({
      experiment_code: body.experiment_code ? sanitizeInput(body.experiment_code, 32) : undefined,
      title: sanitizeInput(body.title, 180),
      discipline: body.discipline || "Computer Science & Engineering",
      developing_institute: sanitizeInput(body.developing_institute, 120),
      simulation_engine: body.simulation_engine || "WebGL 3D Interactive Lab",
      difficulty_tier: body.difficulty_tier || "Intermediate",
      estimated_minutes: Number(body.estimated_minutes ?? 45),
      total_runs: Number(body.total_runs ?? 1),
      avg_completion_pct: Number(body.avg_completion_pct ?? 95.0),
      lab_status: body.lab_status || "Online 24x7",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create Virtual Labs experiment";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
