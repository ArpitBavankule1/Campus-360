import { NextResponse } from "next/server";
import {
  getNadCredentials,
  pushNadCredential,
  syncNadCredentialStatus,
} from "@/lib/nad/nad-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { NadCredentialSyncStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const syncStatus = (searchParams.get("syncStatus") as NadCredentialSyncStatus) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const creds = getNadCredentials({ syncStatus, query });
    return NextResponse.json({ success: true, data: creds });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NAD credentials" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.student_name || !body.roll_number || !body.apaar_id || !body.program_name) {
      return NextResponse.json(
        { success: false, error: "Missing required NAD credential fields" },
        { status: 400 }
      );
    }
    const textValues = [body.student_name, body.roll_number, body.apaar_id, body.program_name];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in credential push" },
        { status: 400 }
      );
    }

    const pushed = pushNadCredential({
      student_name: sanitizeInput(body.student_name, 120),
      roll_number: sanitizeInput(body.roll_number, 48),
      apaar_id: sanitizeInput(body.apaar_id, 64),
      program_name: sanitizeInput(body.program_name, 160),
      graduation_year: sanitizeInput(body.graduation_year || "2026", 12),
      cgpa_or_grade: sanitizeInput(body.cgpa_or_grade || "9.20 CGPA", 48),
      doc_type: sanitizeInput(body.doc_type || "Degree Certificate (DEGREE)", 80),
      sync_status: body.sync_status || "Synced to DigiLocker Vault",
    });

    return NextResponse.json({ success: true, data: pushed }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to push NAD credential" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.nad_uri) {
      return NextResponse.json(
        { success: false, error: "nad_uri is required" },
        { status: 400 }
      );
    }
    const updated = syncNadCredentialStatus(
      body.nad_uri,
      body.sync_status || "Synced to DigiLocker Vault"
    );
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "NAD URI credential not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update credential sync status" },
      { status: 400 }
    );
  }
}
