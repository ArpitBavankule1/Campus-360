import { NextResponse } from "next/server";
import { getVlabsCertificates, issueVlabsCertificate } from "@/lib/vlabs/vlabs-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionToken = sanitizeInput(searchParams.get("sessionToken") || "", 64) || undefined;
    const certs = getVlabsCertificates({ sessionToken });
    return NextResponse.json({ success: true, data: certs });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch Virtual Labs certificates";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.session_token || !body.student_name || !body.apaar_id) {
      return NextResponse.json(
        { success: false, error: "Missing required Virtual Labs certificate fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.student_name) ||
      containsXSS(body.student_name) ||
      containsSQLInjection(body.session_token)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in certificate request" },
        { status: 400 }
      );
    }

    const issued = issueVlabsCertificate({
      session_token: sanitizeInput(body.session_token, 64),
      student_name: sanitizeInput(body.student_name, 120),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      experiment_code: sanitizeInput(body.experiment_code || "CSE-VL-402", 32),
      experiment_title: sanitizeInput(
        body.experiment_title || "Dynamic Red-Black Tree & Dijkstra Pathfinding Visualizer",
        180
      ),
      developing_institute: sanitizeInput(body.developing_institute || "IIT Bombay", 120),
      composite_score: Number(body.composite_score ?? 92),
    });

    return NextResponse.json({ success: true, data: issued }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to issue Virtual Labs certificate";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
