import { NextResponse } from "next/server";
import { getAnrfFacilities, createAnrfFacility } from "@/lib/anrf/anrf-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { AnrfFacilityStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = (searchParams.get("status") as AnrfFacilityStatus) || undefined;
    const facilities = getAnrfFacilities({ status });
    return NextResponse.json({ success: true, data: facilities });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch ANRF mega facilities";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.instrument_name || !body.facility_cluster || !body.custodian_faculty) {
      return NextResponse.json(
        { success: false, error: "Missing required SATHI mega-facility fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.instrument_name) ||
      containsXSS(body.instrument_name) ||
      containsSQLInjection(body.custodian_faculty)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in facility payload" },
        { status: 400 }
      );
    }

    const created = createAnrfFacility({
      instrument_name: sanitizeInput(body.instrument_name, 160),
      facility_cluster: sanitizeInput(body.facility_cluster, 140),
      custodian_faculty: sanitizeInput(body.custodian_faculty, 120),
      next_calibration_date: body.next_calibration_date || new Date(Date.now() + 90 * 86400000).toISOString(),
      hourly_internal_fee: Number(body.hourly_internal_fee ?? 1000),
      external_spoke_slots: Number(body.external_spoke_slots ?? 24),
      uptime_pct: Number(body.uptime_pct ?? 99.0),
      status: body.status || "Operational",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create ANRF facility";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
