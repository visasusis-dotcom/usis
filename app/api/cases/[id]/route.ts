import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { rowToCase } from "@/lib/dbTypes";

type Ctx = { params: { id: string } };

export async function GET(_req: Request, { params }: Ctx) {
  const { data, error } = await supabaseAdmin
    .from("cases")
    .select("*")
    .eq("id", params.id)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  }
  return NextResponse.json({ case: rowToCase(data) });
}

export async function PUT(req: Request, { params }: Ctx) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Petición inválida" }, { status: 400 });
  }

  const patch: Record<string, any> = {};
  if (body.name !== undefined) patch.name = String(body.name).trim();
  if (body.identification !== undefined) patch.identification = String(body.identification).trim();
  if (body.country !== undefined) patch.country = String(body.country).trim();
  if (body.caseName !== undefined) patch.case_name = String(body.caseName).trim();
  if (body.photo !== undefined) patch.photo = body.photo || null;
  if (body.active !== undefined) patch.active = !!body.active;
  if (body.progress !== undefined) patch.progress = clampInt(body.progress, 0, 100, 0);
  if (body.currentStage !== undefined) patch.current_stage = clampInt(body.currentStage, 0, 4, 0);
  if (body.birthDate !== undefined) patch.birth_date = body.birthDate || null;
  if (body.caseDate !== undefined) patch.case_date = body.caseDate || null;

  const { data, error } = await supabaseAdmin
    .from("cases")
    .update(patch)
    .eq("id", params.id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ case: rowToCase(data) });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { error } = await supabaseAdmin.from("cases").delete().eq("id", params.id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

function clampInt(v: any, min: number, max: number, fallback: number) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}
