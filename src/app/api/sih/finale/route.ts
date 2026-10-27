import { NextResponse } from "next/server";
import { getSihGrandFinaleDossiers, createSihGrandFinaleDossier } from "@/lib/sih/sih-engine";
import { SihFinaleStatus, SihTrophyTitle } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = (searchParams.get("status") as SihFinaleStatus) || undefined;
    const trophy = (searchParams.get("trophy") as SihTrophyTitle) || undefined;

    const dossiers = getSihGrandFinaleDossiers({ status, trophy });
    return NextResponse.json({ success: true, count: dossiers.length, data: dossiers });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch SIH grand finale dossiers", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.team_code || !body.team_name || !body.nodal_center_name || !body.nodal_center_state) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields: team_code, team_name, nodal_center_name, nodal_center_state",
        },
        { status: 400 }
      );
    }

    const dossier = createSihGrandFinaleDossier({
      team_code: body.team_code,
      team_name: body.team_name,
      nodal_center_name: body.nodal_center_name,
      nodal_center_state: body.nodal_center_state,
      travel_grant_amount: Number(body.travel_grant_amount) || 35000,
      prize_awarded_amount: Number(body.prize_awarded_amount) || 0,
      national_rank: body.national_rank ? Number(body.national_rank) : undefined,
      trophy_title: body.trophy_title || "Grand Finale Finalist Merit",
      status: body.status || "Scheduled",
    });

    return NextResponse.json({ success: true, data: dossier }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create SIH grand finale dossier", details: String(error) },
      { status: 400 }
    );
  }
}
