import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { rowToCase } from "@/lib/dbTypes";

export async function GET() {
  const { data, error } = await supabaseAdmin
    .from("cases")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ cases: (data || []).map(rowToCase) });
}

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Petición inválida" }, { status: 400 });
  }

  const insert = {
    name: String(body.name || "").trim(),
    identification: String(body.identification || "").trim(),
    country: String(body.country || "").trim(),
    case_name: String(body.caseName || "").trim(),
    photo: body.photo || null,
    active: !!body.active,
    progress: clampInt(body.progress, 0, 100, 0),
    current_stage: clampInt(body.currentStage, 0, 4, 0),
    birth_date: body.birthDate || null,
    case_date: body.caseDate || null,
  };

  if (!insert.name || !insert.identification || !insert.country || !insert.case_name) {
    return NextResponse.json(
      { error: "Faltan campos obligatorios." },
      { status: 400 }
    );
  }

  const { data, error } = await supabaseAdmin
    .from("cases")
    .insert(insert)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ case: rowToCase(data) }, { status: 201 });
}

function clampInt(v: any, min: number, max: number, fallback: number) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}
