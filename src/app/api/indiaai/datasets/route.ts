import { NextResponse } from "next/server";
import { getIndiaAiDatasets, publishIndiaAiDataset } from "@/lib/indiaai/indiaai-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IndiaAiDatasetSector } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sector = (searchParams.get("sector") as IndiaAiDatasetSector) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const datasets = getIndiaAiDatasets({ sector, query });
    return NextResponse.json({ success: true, data: datasets });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch AIKosh datasets" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.domain_sector || !body.indic_languages_supported) {
      return NextResponse.json(
        { success: false, error: "title, domain_sector, and indic_languages_supported are required" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.title) || containsXSS(body.title)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in dataset submission" },
        { status: 400 }
      );
    }

    const newDs = publishIndiaAiDataset({
      title: sanitizeInput(body.title, 180),
      domain_sector: body.domain_sector,
      indic_languages_supported: sanitizeInput(body.indic_languages_supported, 120),
      records_count: Number(body.records_count ?? 50000),
      license_type: sanitizeInput(body.license_type || "India Open Government License (IODL)", 120),
      downloads_count: Number(body.downloads_count ?? 0),
      registry_status: body.registry_status || "Published on AIKosh",
    });

    return NextResponse.json({ success: true, data: newDs }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to publish AIKosh dataset" },
      { status: 400 }
    );
  }
}
