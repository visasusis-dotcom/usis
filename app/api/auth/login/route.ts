import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { verifyPassword, createSessionCookie } from "@/lib/authServer";

export async function POST(req: Request) {
  let body: { username?: string; password?: string; code?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Petición inválida" }, { status: 400 });
  }
  const username = (body.username || "").trim();
  const password = body.password || "";
  const code = (body.code || "").trim();

  if (!username || !password || !code) {
    return NextResponse.json(
      { error: "Faltan datos: usuario, contraseña y código son obligatorios." },
      { status: 400 }
    );
  }

  const { data: user, error } = await supabaseAdmin
    .from("users")
    .select("id, username, password_hash, password_salt, code, case_id")
    .ilike("username", username)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: "Error de servidor" }, { status: 500 });
  }
  if (!user) {
    return NextResponse.json(
      { error: "Datos incorrectos. Verifica tu usuario, contraseña y código." },
      { status: 401 }
    );
  }

  const okPwd = verifyPassword(password, user.password_salt, user.password_hash);
  const okCode = user.code === code;

  if (!okPwd || !okCode) {
    return NextResponse.json(
      { error: "Datos incorrectos. Verifica tu usuario, contraseña y código." },
      { status: 401 }
    );
  }

  createSessionCookie({
    userId: user.id,
    username: user.username,
    caseId: user.case_id,
  });

  return NextResponse.json({ ok: true, caseId: user.case_id });
}
