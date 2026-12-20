import { NextResponse } from "next/server";
import { getNadVerifications, recordNadVerification } from "@/lib/nad/nad-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { NadVerificationChannel } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const channel = (searchParams.get("channel") as NadVerificationChannel) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const verifs = getNadVerifications({ channel, query });
    return NextResponse.json({ success: true, data: verifs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NAD verifications" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.verifier_organization || !body.nad_uri || !body.student_name) {
      return NextResponse.json(
        { success: false, error: "Missing required employer verification fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.verifier_organization) ||
      containsXSS(body.verifier_organization)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in verification log" },
        { status: 400 }
      );
    }

    const newVerif = recordNadVerification({
      verifier_organization: sanitizeInput(body.verifier_organization, 160),
      nad_uri: sanitizeInput(body.nad_uri, 100),
      student_name: sanitizeInput(body.student_name, 120),
      verification_channel: body.verification_channel || "API Setu / DigiLocker Pull API",
    });

    return NextResponse.json({ success: true, data: newVerif }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to log NAD verification" },
      { status: 400 }
    );
  }
}
