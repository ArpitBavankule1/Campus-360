import { NextResponse } from "next/server";
import {
  getIsroMissions,
  registerIsroMission,
  advanceIsroMissionGate,
} from "@/lib/isro/isro-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IsroOrbitClass } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const orbitClass = (searchParams.get("orbitClass") as IsroOrbitClass) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const missions = getIsroMissions({ orbitClass, query });
    return NextResponse.json({ success: true, data: missions });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch CubeSat missions" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.mission_name || !body.payload_architecture || !body.orbit_class) {
      return NextResponse.json(
        { success: false, error: "mission_name, payload_architecture, and orbit_class are required" },
        { status: 400 }
      );
    }
    const textValues = [body.mission_name, body.payload_architecture, body.lead_engineer || ""];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in mission manifest" },
        { status: 400 }
      );
    }

    const created = registerIsroMission({
      mission_name: sanitizeInput(body.mission_name, 180),
      payload_architecture: sanitizeInput(body.payload_architecture, 160),
      orbit_class: body.orbit_class,
      dry_mass_kg: Number(body.dry_mass_kg ?? 3.2),
      telemetry_band: sanitizeInput(body.telemetry_band || "S-Band 2.2 GHz / UHF", 100),
      lead_engineer: sanitizeInput(body.lead_engineer || "Prof. (Dr.) V. S. Krishnan", 120),
      mission_gate: body.mission_gate || "PDR Concept & Link Budget",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to register CubeSat mission" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.mission_code || !body.mission_gate) {
      return NextResponse.json(
        { success: false, error: "mission_code and mission_gate are required" },
        { status: 400 }
      );
    }
    const updated = advanceIsroMissionGate(body.mission_code, body.mission_gate);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "CubeSat mission code not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to advance mission gate" },
      { status: 400 }
    );
  }
}
