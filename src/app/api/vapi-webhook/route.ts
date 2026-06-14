import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const eventType = body?.message?.type;

    // Only process completed calls
    if (eventType !== "end-of-call-report") {
      return NextResponse.json({
        success: true,
      });
    }

    const artifact =
      body?.message?.artifact || {};

    const rawNumber =
      body?.message?.customer?.number ||
      body?.message?.call?.customer?.number ||
      body?.message?.artifact?.customer?.number ||
      "";

    // Convert +918277777747 -> 8277777747
    const customerNumber = rawNumber
      .replace("+91", "")
      .trim();

    const transcript =
      artifact?.transcript || "";

    const recordingUrl =
      artifact?.recordingUrl ||
      body?.message?.recordingUrl ||
      "";

    console.log(
      "CALL FINISHED FOR:",
      customerNumber
    );

    console.log(
      "TRANSCRIPT:",
      transcript
    );

    console.log(
      "RECORDING URL:",
      recordingUrl
    );

    const { data: lead } = await supabase
  .from("leads")
  .select("*")
  .eq("phone", customerNumber);

console.log("FOUND LEAD:", lead);

const { error } = await supabase
  .from("leads")
  .update({
    ai_called: true,
    call_completed: true,
    call_completed_at: new Date().toISOString(),
    call_transcript: transcript,
  })
  .eq("phone", customerNumber);

console.log("UPDATE ERROR:", error);

    if (error) {
      console.error(
        "SUPABASE UPDATE ERROR:",
        error
      );
    } else {
      console.log(
        "LEAD UPDATED SUCCESSFULLY"
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(
      "WEBHOOK ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}