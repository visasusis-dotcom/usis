import "server-only";
import { cookies } from "next/headers";
import crypto from "crypto";

const COOKIE_NAME = "visas_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 días

function getSecret(): string {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("Falta AUTH_SECRET en el entorno");
  return s;
}

// ===== Password hashing (scrypt) =====

export function hashPassword(plain: string): {
  hash: string;
  salt: string;
} {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(plain, salt, 64).toString("hex");
  return { hash, salt };
}

export function verifyPassword(
  plain: string,
  salt: string,
  expectedHash: string
): boolean {
  const calc = crypto.scryptSync(plain, salt, 64).toString("hex");
  if (calc.length !== expectedHash.length) return false;
  return crypto.timingSafeEqual(Buffer.from(calc), Buffer.from(expectedHash));
}

// ===== Cookie firmada (HMAC) =====

export type SessionPayload = {
  userId: string;
  username: string;
  caseId: string | null;
  exp: number;
};

function sign(payload: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
}

export function createSessionCookie(payload: Omit<SessionPayload, "exp">) {
  const data: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + COOKIE_MAX_AGE,
  };
  const json = JSON.stringify(data);
  const b64 = Buffer.from(json).toString("base64url");
  const sig = sign(b64);
  const value = `${b64}.${sig}`;

  cookies().set(COOKIE_NAME, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

export function clearSessionCookie() {
  cookies().delete(COOKIE_NAME);
}

export function readSession(): SessionPayload | null {
  const c = cookies().get(COOKIE_NAME);
  if (!c) return null;
  const [b64, sig] = c.value.split(".");
  if (!b64 || !sig) return null;
  if (sign(b64) !== sig) return null;
  try {
    const json = Buffer.from(b64, "base64url").toString("utf8");
    const data = JSON.parse(json) as SessionPayload;
    if (data.exp < Math.floor(Date.now() / 1000)) return null;
    return data;
  } catch {
    return null;
  }
}
