import { NextResponse } from "next/server";
import {
  getIsmEdaPools,
  provisionIsmEdaPool,
  updateIsmEdaPoolStatus,
} from "@/lib/ism/ism-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IsmEdaVendor } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const vendor = (searchParams.get("vendor") as IsmEdaVendor) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const pools = getIsmEdaPools({ vendor, query });
    return NextResponse.json({ success: true, data: pools });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch EDA license pools" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.tool_suite_name || !body.eda_vendor || !body.target_process_node) {
      return NextResponse.json(
        { success: false, error: "tool_suite_name, eda_vendor, and target_process_node are required" },
        { status: 400 }
      );
    }
    const textValues = [body.tool_suite_name, body.target_process_node];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in EDA pool configuration" },
        { status: 400 }
      );
    }

    const created = provisionIsmEdaPool({
      tool_suite_name: sanitizeInput(body.tool_suite_name, 160),
      eda_vendor: body.eda_vendor,
      seats_licensed: Number(body.seats_licensed ?? 25),
      seats_in_use: Number(body.seats_in_use ?? 0),
      license_server_uri: sanitizeInput(
        body.license_server_uri || "27000@chipin-eda.cdac.in",
        120
      ),
      target_process_node: sanitizeInput(body.target_process_node, 100),
      pool_status: body.pool_status || "License Server Online",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to provision EDA license pool" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.pool_code || !body.pool_status) {
      return NextResponse.json(
        { success: false, error: "pool_code and pool_status are required" },
        { status: 400 }
      );
    }
    const updated = updateIsmEdaPoolStatus(body.pool_code, body.pool_status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "EDA license pool code not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update EDA pool status" },
      { status: 400 }
    );
  }
}
