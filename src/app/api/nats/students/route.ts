import { NextRequest, NextResponse } from "next/server";
import { getNatsStudents, addNatsStudent } from "@/lib/nats/nats-engine";

export async function GET() {
  try {
    const students = getNatsStudents();
    return NextResponse.json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NATS student roster" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.student_name || !body.apaar_id || !body.discipline) {
      return NextResponse.json(
        { success: false, error: "Missing required student details (student_name, apaar_id, discipline)" },
        { status: 400 }
      );
    }
    const created = addNatsStudent(body);
    return NextResponse.json({
      success: true,
      message: "Student enrolled in NATS portal successfully",
      data: created,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to create NATS student enrollment record" },
      { status: 500 }
    );
  }
}
