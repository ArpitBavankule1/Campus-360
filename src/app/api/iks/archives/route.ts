import { NextResponse } from "next/server";
import { getIksArchives, createIksArchive } from "@/lib/iks/iks-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IksArchiveAccessStatus } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const accessStatus = (searchParams.get("accessStatus") as IksArchiveAccessStatus) || undefined;
    const archives = getIksArchives({ accessStatus });
    return NextResponse.json({ success: true, data: archives });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch IKS manuscript archives";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.manuscript_title || !body.script_language || !body.subject_discipline) {
      return NextResponse.json(
        { success: false, error: "Missing required IKS manuscript archive fields" },
        { status: 400 }
      );
    }
    if (
      containsSQLInjection(body.manuscript_title) ||
      containsXSS(body.manuscript_title) ||
      containsSQLInjection(body.script_language)
    ) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in manuscript archive payload" },
        { status: 400 }
      );
    }

    const created = createIksArchive({
      manuscript_title: sanitizeInput(body.manuscript_title, 180),
      script_language: sanitizeInput(body.script_language, 120),
      era_century: sanitizeInput(body.era_century || "16th Century CE", 64),
      subject_discipline: sanitizeInput(body.subject_discipline, 120),
      folio_count: Number(body.folio_count ?? 120),
      digitization_dpi: Number(body.digitization_dpi ?? 600),
      ocr_transcribed_pct: Number(body.ocr_transcribed_pct ?? 85),
      access_status: body.access_status || "Open Scholar Access",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create IKS manuscript archive";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
