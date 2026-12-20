import { NextResponse } from "next/server";
import { getNadAnchors, createNadMerkleAnchor } from "@/lib/nad/nad-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET() {
  try {
    const anchors = getNadAnchors();
    return NextResponse.json({ success: true, data: anchors });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NAD Merkle anchors" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.merkle_batch_id || !body.records_count) {
      return NextResponse.json(
        { success: false, error: "merkle_batch_id and records_count are required" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.merkle_batch_id) || containsXSS(body.merkle_batch_id)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in Merkle anchor request" },
        { status: 400 }
      );
    }

    const anchor = createNadMerkleAnchor({
      merkle_batch_id: sanitizeInput(body.merkle_batch_id, 64),
      records_count: Number(body.records_count),
      anchor_network: sanitizeInput(
        body.anchor_network || "NIC National Blockchain (Vishwasya)",
        120
      ),
      sealed_by_officer: sanitizeInput(
        body.sealed_by_officer || "Dr. R. K. Deshmukh (CoE)",
        120
      ),
    });

    return NextResponse.json({ success: true, data: anchor }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create Merkle anchor" },
      { status: 400 }
    );
  }
}
