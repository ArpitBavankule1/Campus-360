import { NextRequest, NextResponse } from "next/server";
import { getNatsCertificates, addNatsCertificate } from "@/lib/nats/nats-engine";

export async function GET() {
  try {
    const certificates = getNatsCertificates();
    return NextResponse.json({
      success: true,
      count: certificates.length,
      data: certificates,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NATS certificate issuances" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.student_name || !body.final_grade) {
      return NextResponse.json(
        { success: false, error: "Missing required certificate details (student_name, final_grade)" },
        { status: 400 }
      );
    }
    const created = addNatsCertificate(body);
    return NextResponse.json({
      success: true,
      message: "National Apprenticeship Certificate (NAC) issued successfully",
      data: created,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to issue NATS certificate" },
      { status: 500 }
    );
  }
}
