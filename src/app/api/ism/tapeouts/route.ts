import { NextResponse } from "next/server";
import {
  getIsmTapeouts,
  submitIsmTapeout,
  advanceIsmTapeoutStage,
} from "@/lib/ism/ism-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IsmFoundryNode } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const foundry = (searchParams.get("foundry") as IsmFoundryNode) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const tapeouts = getIsmTapeouts({ foundry, query });
    return NextResponse.json({ success: true, data: tapeouts });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ASIC tape-out projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.chip_project_title || !body.architecture_family || !body.foundry_node) {
      return NextResponse.json(
        { success: false, error: "chip_project_title, architecture_family, and foundry_node are required" },
        { status: 400 }
      );
    }
    const textValues = [body.chip_project_title, body.architecture_family, body.lead_architect || ""];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in tape-out submission" },
        { status: 400 }
      );
    }

    const created = submitIsmTapeout({
      chip_project_title: sanitizeInput(body.chip_project_title, 180),
      architecture_family: sanitizeInput(body.architecture_family, 140),
      foundry_node: body.foundry_node,
      die_area_mm2: Number(body.die_area_mm2 ?? 4.5),
      lead_architect: sanitizeInput(body.lead_architect || "Prof. (Dr.) A. V. Kulkarni", 120),
      tapeout_stage: body.tapeout_stage || "RTL Verification & Synthesis",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to submit tape-out project" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.tapeout_code || !body.tapeout_stage) {
      return NextResponse.json(
        { success: false, error: "tapeout_code and tapeout_stage are required" },
        { status: 400 }
      );
    }
    const updated = advanceIsmTapeoutStage(body.tapeout_code, body.tapeout_stage);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Tape-out project code not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to advance tape-out stage" },
      { status: 400 }
    );
  }
}
