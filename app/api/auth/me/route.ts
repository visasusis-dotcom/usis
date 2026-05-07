import { NextResponse } from "next/server";
import { readSession } from "@/lib/authServer";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { rowToCase } from "@/lib/dbTypes";

export async function GET() {
  const session = readSession();
  if (!session) {
    return NextResponse.json({ user: null }, { status: 200 });
  }

  let caseRecord = null;
  if (session.caseId) {
    const { data } = await supabaseAdmin
      .from("cases")
      .select("*")
      .eq("id", session.caseId)
      .maybeSingle();
    if (data) caseRecord = rowToCase(data);
  }

  return NextResponse.json({
    user: {
      id: session.userId,
      username: session.username,
      caseId: session.caseId,
    },
    case: caseRecord,
  });
}
