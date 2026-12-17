import { NextResponse } from "next/server";
import {
  getOnosReimbursements,
  submitOnosApcReimbursement,
  approveOnosApcReimbursement,
} from "@/lib/onos/onos-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { OnosApcDisbursementStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = (searchParams.get("status") as OnosApcDisbursementStatus) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const claims = getOnosReimbursements({ status, query });
    return NextResponse.json({ success: true, data: claims });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch ONOS APC claims" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.paper_title || !body.author_name || !body.doi || !body.journal_name || !body.apc_amount_inr) {
      return NextResponse.json(
        { success: false, error: "Missing required APC reimbursement claim fields" },
        { status: 400 }
      );
    }
    const textValues = [body.paper_title, body.author_name, body.doi, body.journal_name];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in APC submission" },
        { status: 400 }
      );
    }

    const newClaim = submitOnosApcReimbursement({
      paper_title: sanitizeInput(body.paper_title, 220),
      author_name: sanitizeInput(body.author_name, 120),
      doi: sanitizeInput(body.doi, 120),
      journal_name: sanitizeInput(body.journal_name, 160),
      publisher_name: sanitizeInput(body.publisher_name || "IEEE Xplore Digital Library", 120),
      q1_quartile_verified: body.q1_quartile_verified ?? true,
      apc_amount_inr: Number(body.apc_amount_inr),
    });

    return NextResponse.json({ success: true, data: newClaim }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to submit APC reimbursement" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.apc_claim_code) {
      return NextResponse.json(
        { success: false, error: "apc_claim_code is required" },
        { status: 400 }
      );
    }
    const updated = approveOnosApcReimbursement(
      body.apc_claim_code,
      body.disbursement_status || "Approved & Paid via ONOS Central Pool"
    );
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "APC claim record not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update APC claim status" },
      { status: 400 }
    );
  }
}
