import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { hashPassword } from "@/lib/authServer";
import { rowToUser } from "@/lib/dbTypes";

export async function GET() {
  const { data, error } = await supabaseAdmin
    .from("users")
    .select("id, username, code, full_name, case_id, created_at, updated_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({
    users: (data || []).map((r: any) =>
      rowToUser({ ...r, password_hash: "", password_salt: "" })
    ),
  });
}

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Petición inválida" }, { status: 400 });
  }

  const username = String(body.username || "").trim();
  const password = String(body.password || "");
  const code = String(body.code || "").trim();
  const caseId = body.caseId ? String(body.caseId) : null;
  const fullName = body.fullName ? String(body.fullName).trim() : null;

  if (!username) return NextResponse.json({ error: "El usuario es obligatorio." }, { status: 400 });
  if (password.length < 4)
    return NextResponse.json({ error: "La contraseña debe tener al menos 4 caracteres." }, { status: 400 });
  if (!code) return NextResponse.json({ error: "El código es obligatorio." }, { status: 400 });
  if (!caseId) return NextResponse.json({ error: "Selecciona un caso." }, { status: 400 });

  const { data: existing } = await supabaseAdmin
    .from("users")
    .select("id")
    .ilike("username", username)
    .maybeSingle();
  if (existing) {
    return NextResponse.json({ error: "Ya existe un usuario con ese nombre." }, { status: 409 });
  }

  const { hash, salt } = hashPassword(password);

  const { data, error } = await supabaseAdmin
    .from("users")
    .insert({
      username,
      password_hash: hash,
      password_salt: salt,
      code,
      full_name: fullName,
      case_id: caseId,
    })
    .select("id, username, code, full_name, case_id, created_at, updated_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    { user: rowToUser({ ...(data as any), password_hash: "", password_salt: "" }) },
    { status: 201 }
  );
}
