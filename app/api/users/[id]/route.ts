import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { hashPassword } from "@/lib/authServer";
import { rowToUser } from "@/lib/dbTypes";

type Ctx = { params: { id: string } };

export async function PUT(req: Request, { params }: Ctx) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Petición inválida" }, { status: 400 });
  }

  const patch: Record<string, any> = {};

  if (body.username !== undefined) {
    const u = String(body.username).trim();
    if (!u) return NextResponse.json({ error: "El usuario es obligatorio." }, { status: 400 });
    const { data: dup } = await supabaseAdmin
      .from("users")
      .select("id")
      .ilike("username", u)
      .neq("id", params.id)
      .maybeSingle();
    if (dup) return NextResponse.json({ error: "Ya existe un usuario con ese nombre." }, { status: 409 });
    patch.username = u;
  }

  if (body.password) {
    if (String(body.password).length < 4)
      return NextResponse.json({ error: "La contraseña debe tener al menos 4 caracteres." }, { status: 400 });
    const { hash, salt } = hashPassword(String(body.password));
    patch.password_hash = hash;
    patch.password_salt = salt;
  }

  if (body.code !== undefined) patch.code = String(body.code).trim();
  if (body.caseId !== undefined) patch.case_id = body.caseId || null;
  if (body.fullName !== undefined)
    patch.full_name = body.fullName ? String(body.fullName).trim() : null;

  const { data, error } = await supabaseAdmin
    .from("users")
    .update(patch)
    .eq("id", params.id)
    .select("id, username, code, full_name, case_id, created_at, updated_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({
    user: rowToUser({ ...(data as any), password_hash: "", password_salt: "" }),
  });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { error } = await supabaseAdmin.from("users").delete().eq("id", params.id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
