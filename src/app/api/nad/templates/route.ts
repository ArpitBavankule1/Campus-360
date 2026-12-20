import { NextResponse } from "next/server";
import { getNadTemplates, createNadTemplate } from "@/lib/nad/nad-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { NadDocTypeCategory } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const docType = (searchParams.get("docType") as NadDocTypeCategory) || undefined;
    const templates = getNadTemplates({ docType });
    return NextResponse.json({ success: true, data: templates });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NAD templates" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.award_title || !body.doc_type_category) {
      return NextResponse.json(
        { success: false, error: "award_title and doc_type_category are required" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.award_title) || containsXSS(body.award_title)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in template title" },
        { status: 400 }
      );
    }

    const newTpl = createNadTemplate({
      award_title: sanitizeInput(body.award_title, 180),
      doc_type_category: body.doc_type_category,
      xml_schema_version: sanitizeInput(body.xml_schema_version || "NAD-XML-v4.2", 32),
      total_issued_count: Number(body.total_issued_count ?? 0),
      digilocker_fetch_enabled: body.digilocker_fetch_enabled ?? true,
      template_status: body.template_status || "Production Approved",
    });

    return NextResponse.json({ success: true, data: newTpl }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create NAD template" },
      { status: 400 }
    );
  }
}
