import { NextResponse } from "next/server";
import { getEbsbBhashaTranslations, addEbsbBhashaTranslation } from "@/lib/ebsb/ebsb-engine";
import { containsSQLInjection, containsXSS, sanitizeInput } from "@/lib/security/sanitize";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const language = sanitizeInput(searchParams.get("language") || "", 64) || undefined;
    const query = sanitizeInput(searchParams.get("query") || "", 120) || undefined;

    const entries = getEbsbBhashaTranslations({ language, query });
    return NextResponse.json({ success: true, data: entries });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch Bhasha Sangam entries" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.english_phrase || !body.home_state_script || !body.paired_state_script) {
      return NextResponse.json(
        { success: false, error: "english_phrase, home_state_script, and paired_state_script are required" },
        { status: 400 }
      );
    }
    const textValues = [body.english_phrase, body.home_state_script, body.paired_state_script];
    if (textValues.some((v) => containsSQLInjection(String(v)) || containsXSS(String(v)))) {
      return NextResponse.json(
        { success: false, error: "Blocked unsafe characters in Bhasha Sangam phrase" },
        { status: 400 }
      );
    }

    const newEntry = addEbsbBhashaTranslation({
      paired_language: sanitizeInput(body.paired_language || "Odia", 48),
      english_phrase: sanitizeInput(body.english_phrase, 180),
      home_state_script: sanitizeInput(body.home_state_script, 180),
      paired_state_script: sanitizeInput(body.paired_state_script, 180),
      phonetic_pronunciation: sanitizeInput(body.phonetic_pronunciation || "", 180),
      category_tag: sanitizeInput(body.category_tag || "Daily Conversation", 80),
      verified_learners_count: Number(body.verified_learners_count ?? 1),
    });

    return NextResponse.json({ success: true, data: newEntry }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to add Bhasha Sangam phrase" },
      { status: 400 }
    );
  }
}
