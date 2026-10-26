import { NextResponse } from "next/server";
import { getNdliResources, createNdliResource } from "@/lib/ndli/ndli-engine";
import { NdliDiscipline, NdliResourceType } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const discipline = (searchParams.get("discipline") as NdliDiscipline) || undefined;
    const resource_type = (searchParams.get("type") as NdliResourceType) || undefined;
    const query = searchParams.get("q") || undefined;

    const resources = getNdliResources({ discipline, resource_type, query });
    return NextResponse.json({ success: true, count: resources.length, data: resources });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NDLI digital resources", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.author || !body.resource_type || !body.discipline || !body.access_url) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: title, author, resource_type, discipline, access_url" },
        { status: 400 }
      );
    }
    const resource = createNdliResource({
      title: body.title,
      author: body.author,
      resource_type: body.resource_type,
      discipline: body.discipline,
      source_repository: body.source_repository || "NDLI Central IIT-Kharagpur",
      access_url: body.access_url,
      language: body.language || "English",
      is_open_access: body.is_open_access !== undefined ? Boolean(body.is_open_access) : true,
      downloads_count: Number(body.downloads_count) || 0,
      curated_by: body.curated_by || "Institutional NDLI Committee",
    });
    return NextResponse.json({ success: true, data: resource }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to curate NDLI resource", details: String(error) },
      { status: 400 }
    );
  }
}
