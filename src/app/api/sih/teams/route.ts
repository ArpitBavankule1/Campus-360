import { NextResponse } from "next/server";
import { getSihTeams, createSihTeam, updateSihTeamStatus } from "@/lib/sih/sih-engine";
import { SihCategory, SihTeamStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = (searchParams.get("status") as SihTeamStatus) || undefined;
    const category = (searchParams.get("category") as SihCategory) || undefined;
    const query = searchParams.get("q") || undefined;

    const teams = getSihTeams({ status, category, query });
    return NextResponse.json({ success: true, count: teams.length, data: teams });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch SIH teams", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (
      !body.team_name ||
      !body.team_leader_name ||
      !body.team_leader_email ||
      !body.team_leader_apaar_id ||
      !body.department ||
      !body.ps_code ||
      !body.ps_title
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields: team_name, team_leader_name, team_leader_email, team_leader_apaar_id, department, ps_code, ps_title",
        },
        { status: 400 }
      );
    }

    const femaleCount = Number(body.female_members_count) || 1;
    if (femaleCount < 1) {
      return NextResponse.json(
        { success: false, error: "SIH compliance rule violation: Team must include at least 1 female member." },
        { status: 400 }
      );
    }

    const team = createSihTeam({
      team_name: body.team_name,
      team_leader_name: body.team_leader_name,
      team_leader_email: body.team_leader_email,
      team_leader_apaar_id: body.team_leader_apaar_id,
      department: body.department,
      academic_year: body.academic_year || "3rd Year",
      female_members_count: femaleCount,
      total_members_count: 6,
      internal_mentor_name: body.internal_mentor_name || "Faculty Mentor (Assigned)",
      external_industry_mentor_name: body.external_industry_mentor_name || "Industry Expert (Nominated)",
      ps_code: body.ps_code,
      ps_title: body.ps_title,
      category: body.category || "Software",
      status: body.status || "Registered",
    });

    return NextResponse.json({ success: true, data: team }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create SIH team nomination", details: String(error) },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.team_code || !body.status) {
      return NextResponse.json(
        { success: false, error: "Missing team_code or status" },
        { status: 400 }
      );
    }
    const updated = updateSihTeamStatus(body.team_code, body.status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Team not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update team status", details: String(error) },
      { status: 400 }
    );
  }
}
