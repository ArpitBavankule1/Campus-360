import { NextResponse } from "next/server";
import {
  getIsroNavicFeeds,
  registerIsroNavicFeed,
  updateIsroNavicFeedStatus,
} from "@/lib/isro/isro-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";
import { IsroGeospatialStream } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const stream = (searchParams.get("stream") as IsroGeospatialStream) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const feeds = getIsroNavicFeeds({ stream, query });
    return NextResponse.json({ success: true, data: feeds });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch NavIC/Bhuvan feeds" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.station_name || !body.geospatial_stream) {
      return NextResponse.json(
        { success: false, error: "station_name and geospatial_stream are required" },
        { status: 400 }
      );
    }
    if (containsSQLInjection(body.station_name) || containsXSS(body.station_name)) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in NavIC station registration" },
        { status: 400 }
      );
    }

    const created = registerIsroNavicFeed({
      station_name: sanitizeInput(body.station_name, 160),
      geospatial_stream: body.geospatial_stream,
      carrier_snr_dbhz: Number(body.carrier_snr_dbhz ?? 46.5),
      spatial_resolution_m: Number(body.spatial_resolution_m ?? 1.5),
      uptime_pct: Number(body.uptime_pct ?? 99.5),
      feed_status: body.feed_status || "NavIC Lock Synchronized",
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to register NavIC/Bhuvan feed" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body.feed_code || !body.feed_status) {
      return NextResponse.json(
        { success: false, error: "feed_code and feed_status are required" },
        { status: 400 }
      );
    }
    const updated = updateIsroNavicFeedStatus(body.feed_code, body.feed_status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "NavIC feed code not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update NavIC feed status" },
      { status: 400 }
    );
  }
}
