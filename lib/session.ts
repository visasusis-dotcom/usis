"use client";

import type { CaseRecord } from "./dbTypes";

export type ClientSession = {
  user: { id: string; username: string; caseId: string | null };
  case: CaseRecord | null;
};

export async function fetchSession(): Promise<ClientSession | null> {
  const res = await fetch("/api/auth/me", { cache: "no-store" });
  if (!res.ok) return null;
  const data = await res.json();
  if (!data.user) return null;
  return data;
}

export async function logout(): Promise<void> {
  await fetch("/api/auth/logout", { method: "POST" });
}
