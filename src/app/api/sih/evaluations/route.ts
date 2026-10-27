import { NextResponse } from "next/server";
import { getSihEvaluations, createSihEvaluation } from "@/lib/sih/sih-engine";
import { SihJuryRecommendation } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const recommendation = (searchParams.get("recommendation") as SihJuryRecommendation) || undefined;
    const query = searchParams.get("q") || undefined;

    const evaluations = getSihEvaluations({ recommendation, query });
    return NextResponse.json({ success: true, count: evaluations.length, data: evaluations });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch SIH internal evaluations", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.team_code || !body.team_name || !body.ps_code || !body.jury_chair_name) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: team_code, team_name, ps_code, jury_chair_name" },
        { status: 400 }
      );
    }

    const evalRecord = createSihEvaluation({
      team_code: body.team_code,
      team_name: body.team_name,
      ps_code: body.ps_code,
      jury_chair_name: body.jury_chair_name,
      jury_panel: body.jury_panel || "Academic & Industry Joint Jury",
      novelty_score: Number(body.novelty_score) || 20,
      technical_feasibility_score: Number(body.technical_feasibility_score) || 20,
      impact_score: Number(body.impact_score) || 20,
      presentation_prototype_score: Number(body.presentation_prototype_score) || 20,
      jury_recommendation: body.jury_recommendation || "Nominated for National SIH Portal",
      remarks: body.remarks || "Internal campus hackathon screening jury passed.",
    });

    return NextResponse.json({ success: true, data: evalRecord }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create internal evaluation", details: String(error) },
      { status: 400 }
    );
  }
}
