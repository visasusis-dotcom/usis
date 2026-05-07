"use client";

import type { UserRecord } from "./dbTypes";
export type { UserRecord } from "./dbTypes";

export type UserCreatePayload = {
  username: string;
  password: string;
  code: string;
  caseId: string;
  fullName?: string;
};

export type UserUpdatePayload = {
  username?: string;
  password?: string;
  code?: string;
  caseId?: string;
  fullName?: string;
};

export async function getAllUsers(): Promise<UserRecord[]> {
  const res = await fetch("/api/users", { cache: "no-store" });
  if (!res.ok) return [];
  const data = await res.json();
  return data.users || [];
}

export async function createUser(
  payload: UserCreatePayload
): Promise<UserRecord | { error: string }> {
  const res = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) return { error: data.error || "Error al crear usuario" };
  return data.user;
}

export async function updateUser(
  id: string,
  patch: UserUpdatePayload
): Promise<UserRecord | { error: string }> {
  const res = await fetch(`/api/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  const data = await res.json();
  if (!res.ok) return { error: data.error || "Error al actualizar" };
  return data.user;
}

export async function deleteUser(id: string): Promise<boolean> {
  const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
  return res.ok;
}
