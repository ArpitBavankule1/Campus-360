import { NextResponse } from "next/server";
import {
  getNqmCircuits,
  submitNqmCircuitJob,
  updateNqmCircuitStatus,
} from "@/lib/nqm/nqm-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { NqmSimulatorBackend } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const backend = (searchParams.get("backend") as NqmSimulatorBackend) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const circuits = getNqmCircuits({ backend, query });
    return NextResponse.json({ success: true, data: circuits });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch QSim circuits" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.experiment_title || !body.algorithm_family || !body.simulator_backend) {
      return NextResponse.json(
        { success: false, error: "experiment_title, algorithm_family, and simulator_backend are required" },
        { status: 400 }
      );
    }
    const textValues = [body.experiment_title, body.algorithm_family, body.lead_researcher || ""];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in QSim circuit job" },
        { status: 400 }
      );
    }

    const created = submitNqmCircuitJob({
      experiment_title: sanitizeInput(body.experiment_title, 180),
      algorithm_family: sanitizeInput(body.algorithm_family, 140),
      simulator_backend: body.simulator_backend,
      qubit_count: Number(body.qubit_count ?? 16),
      circuit_depth: Number(body.circuit_depth ?? 120),
      fidelity_pct: Number(body.fidelity_pct ?? 98.2),
      lead_researcher: sanitizeInput(body.lead_researcher || "Prof. (Dr.) N. Ramanathan", 120),
      job_status: body.job_status || "Queued on QSim Cluster",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to submit QSim circuit job" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.circuit_code || !body.job_status) {
      return NextResponse.json(
        { success: false, error: "circuit_code and job_status are required" },
        { status: 400 }
      );
    }
    const updated = updateNqmCircuitStatus(body.circuit_code, body.job_status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "QSim circuit code not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update QSim circuit status" },
      { status: 400 }
    );
  }
}
