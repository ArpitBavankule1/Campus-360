import { NextResponse } from "next/server";
import { getNdliEvents, createNdliEvent } from "@/lib/ndli/ndli-engine";
import { NdliEventCategory } from "@/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = (searchParams.get("category") as NdliEventCategory) || undefined;
    const status = searchParams.get("status") || undefined;

    const events = getNdliEvents({ category, status });
    return NextResponse.json({ success: true, count: events.length, data: events });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch NDLI club events", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.event_category || !body.description || !body.event_date) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: title, event_category, description, event_date" },
        { status: 400 }
      );
    }
    const event = createNdliEvent({
      title: body.title,
      event_category: body.event_category,
      description: body.description,
      event_date: body.event_date,
      venue: body.venue || "Hybrid / Central Library Auditorium",
      registered_participants: Number(body.registered_participants) || 0,
      max_capacity: Number(body.max_capacity) || 500,
      national_rank: body.national_rank ? Number(body.national_rank) : undefined,
      status: body.status || "Upcoming",
    });
    return NextResponse.json({ success: true, data: event }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create NDLI event", details: String(error) },
      { status: 400 }
    );
  }
}
