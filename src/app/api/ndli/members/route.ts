import { NextResponse } from "next/server";
import { getNdliMembers, createNdliMember } from "@/lib/ndli/ndli-engine";
import { NdliMemberRole, NdliRegistrationStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const role = (searchParams.get("role") as NdliMemberRole) || undefined;
    const status = (searchParams.get("status") as NdliRegistrationStatus) || undefined;
    const query = searchParams.get("q") || undefined;

    const members = getNdliMembers({ role, status, query });
    return NextResponse.json({ success: true, count: members.length, data: members });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NDLI members", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.full_name || !body.email || !body.department || !body.ndli_user_id) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: full_name, email, department, ndli_user_id" },
        { status: 400 }
      );
    }
    const member = createNdliMember({
      user_id: body.user_id || `usr-${Date.now()}`,
      full_name: body.full_name,
      email: body.email,
      member_role: body.member_role || "Student",
      department: body.department,
      ndli_user_id: body.ndli_user_id,
      registration_status: body.registration_status || "Verified Active",
      reading_hours: Number(body.reading_hours) || 0,
      downloads_count: Number(body.downloads_count) || 0,
      club_events_attended: Number(body.club_events_attended) || 0,
    });
    return NextResponse.json({ success: true, data: member }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create NDLI member registration", details: String(error) },
      { status: 400 }
    );
  }
}
