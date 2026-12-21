import { NextResponse } from "next/server";
import {
  getIndiaAiAllocations,
  createIndiaAiAllocation,
  updateIndiaAiQueueStatus,
} from "@/lib/indiaai/indiaai-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IndiaAiAcceleratorModel } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const model = (searchParams.get("model") as IndiaAiAcceleratorModel) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const allocations = getIndiaAiAllocations({ model, query });
    return NextResponse.json({ success: true, data: allocations });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch GPU allocations" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.assigned_project || !body.principal_investigator || !body.accelerator_model) {
      return NextResponse.json(
        { success: false, error: "assigned_project, principal_investigator, and accelerator_model are required" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.assigned_project) || containsXSS(body.assigned_project)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in GPU allocation" },
        { status: 400 }
      );
    }

    const created = createIndiaAiAllocation({
      cluster_partition_name: sanitizeInput(
        body.cluster_partition_name || "param-siddhi-h100-node",
        80
      ),
      accelerator_model: body.accelerator_model,
      gpu_count: Number(body.gpu_count ?? 8),
      vram_gb: Number(body.vram_gb ?? 640),
      assigned_project: sanitizeInput(body.assigned_project, 180),
      principal_investigator: sanitizeInput(body.principal_investigator, 120),
      hours_allocated: Number(body.hours_allocated ?? 12000),
      hours_used: Number(body.hours_used ?? 0),
      queue_status: body.queue_status || "Quota Active Ready",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create GPU allocation" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.allocation_code || !body.queue_status) {
      return NextResponse.json(
        { success: false, error: "allocation_code and queue_status are required" },
        { status: 400 }
      );
    }
    const updated = updateIndiaAiQueueStatus(body.allocation_code, body.queue_status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "GPU allocation code not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update GPU queue status" },
      { status: 400 }
    );
  }
}
