import { NextResponse } from "next/server";
import { getNccCadets, enrollNccCadet, updateNccCadet } from "@/lib/ncc/ncc-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { NccCadetRank, NccCadetDivision } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const rank = (searchParams.get("rank") as NccCadetRank) || undefined;
    const division = (searchParams.get("division") as NccCadetDivision) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const cadets = getNccCadets({ rank, division, query });
    return NextResponse.json({ success: true, data: cadets });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NCC cadets" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.full_name || !body.department || !body.apaar_id) {
      return NextResponse.json(
        { success: false, error: "Missing required cadet enrollment fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.full_name) ||
      containsXSS(body.full_name) ||
      containsSQLInjection(body.apaar_id)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in cadet profile" },
        { status: 400 }
      );
    }

    const newCadet = enrollNccCadet({
      full_name: sanitizeInput(body.full_name, 120),
      rank: body.rank || "Cadet",
      division: body.division || "Senior Division (SD)",
      wing: body.wing || "Army Wing",
      department: sanitizeInput(body.department, 120),
      academic_year: body.academic_year || "1st Year",
      apaar_id: sanitizeInput(body.apaar_id, 64),
      blood_group: sanitizeInput(body.blood_group || "O+", 10),
      parades_attended: Number(body.parades_attended ?? 32),
      parades_total: Number(body.parades_total ?? 40),
      status: body.status || "Active Cadet",
    });
    return NextResponse.json({ success: true, data: newCadet }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to enroll NCC cadet" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.regimental_number) {
      return NextResponse.json(
        { success: false, error: "regimental_number is required" },
        { status: 400 }
      );
    }
    const updated = updateNccCadet(body.regimental_number, body);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Cadet regimental record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update NCC cadet" },
      { status: 400 }
    );
  }
}
