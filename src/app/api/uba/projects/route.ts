import { NextRequest, NextResponse } from "next/server";
import { getUbaProjects, addUbaProject, updateUbaProject } from "@/lib/uba/uba-engine";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const theme = searchParams.get("theme") || undefined;
    const projects = getUbaProjects(theme);
    return NextResponse.json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch UBA technology projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.title || !body.seg_theme || !body.innovative_solution) {
      return NextResponse.json(
        { success: false, error: "Missing required technology project fields" },
        { status: 400 }
      );
    }
    const created = addUbaProject(body);
    return NextResponse.json({
      success: true,
      message: "Technology intervention proposal submitted for SEG evaluation",
      data: created,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to submit technology project" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...patch } = body;
    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing project ID for update" },
        { status: 400 }
      );
    }
    const updated = updateUbaProject(id, patch);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Technology project not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Technology project updated successfully",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to update project" },
      { status: 500 }
    );
  }
}
