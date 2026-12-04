import { NextResponse } from "next/server";
import { getNccParades, logNccParade } from "@/lib/ncc/ncc-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { NccTrainingCategory } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = (searchParams.get("category") as NccTrainingCategory) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const parades = getNccParades({ category, query });
    return NextResponse.json({ success: true, data: parades });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NCC parades" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.category || !body.parade_ground || !body.instructor_name) {
      return NextResponse.json(
        { success: false, error: "Missing required parade session fields" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.title) || containsXSS(body.title)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in parade payload" },
        { status: 400 }
      );
    }

    const newParade = logNccParade({
      title: sanitizeInput(body.title, 180),
      category: body.category,
      parade_date: body.parade_date || new Date().toISOString(),
      parade_ground: sanitizeInput(body.parade_ground, 150),
      instructor_name: sanitizeInput(body.instructor_name, 120),
      cadets_present: Number(body.cadets_present ?? 130),
      drill_hours_awarded: Number(body.drill_hours_awarded ?? 4),
      remarks: body.remarks ? sanitizeInput(body.remarks, 300) : undefined,
    });
    return NextResponse.json({ success: true, data: newParade }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to log NCC parade" },
      { status: 400 }
    );
  }
}
