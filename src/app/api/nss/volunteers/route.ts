import { NextResponse } from "next/server";
import { getNssVolunteers, createNssVolunteer, updateNssVolunteerHours } from "@/lib/nss/nss-engine";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") as any;
    const department = searchParams.get("department") || undefined;
    const query = searchParams.get("query") || undefined;

    const volunteers = getNssVolunteers({ status, department, query });
    return NextResponse.json({ success: true, data: volunteers });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NSS volunteers" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.full_name || !body.roll_number || !body.department || !body.email) {
      return NextResponse.json(
        { success: false, error: "Missing required volunteer enrollment fields" },
        { status: 400 }
      );
    }
    const newVol = createNssVolunteer(body);
    return NextResponse.json({ success: true, data: newVol }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to enroll NSS volunteer" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.volunteer_code) {
      return NextResponse.json(
        { success: false, error: "volunteer_code is required" },
        { status: 400 }
      );
    }
    const updated = updateNssVolunteerHours(
      body.volunteer_code,
      Number(body.regular_hours_to_add || 0),
      Boolean(body.camp_attended || false)
    );
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Volunteer not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update volunteer hours" },
      { status: 400 }
    );
  }
}
