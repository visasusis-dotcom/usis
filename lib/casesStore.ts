"use client";

import type { CaseRecord } from "./dbTypes";
export type { CaseRecord } from "./dbTypes";

export type CaseDraft = Omit<CaseRecord, "id" | "createdAt" | "updatedAt">;

export async function getAllCases(): Promise<CaseRecord[]> {
  const res = await fetch("/api/cases", { cache: "no-store" });
  if (!res.ok) return [];
  const data = await res.json();
  return data.cases || [];
}

export async function getCaseById(id: string): Promise<CaseRecord | undefined> {
  const res = await fetch(`/api/cases/${id}`, { cache: "no-store" });
  if (!res.ok) return undefined;
  const data = await res.json();
  return data.case;
}

export async function createCase(
  draft: CaseDraft
): Promise<CaseRecord | { error: string }> {
  const res = await fetch("/api/cases", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(draft),
  });
  const data = await res.json();
  if (!res.ok) return { error: data.error || "Error al crear el caso" };
  return data.case;
}

export async function updateCase(
  id: string,
  patch: Partial<CaseDraft>
): Promise<CaseRecord | { error: string }> {
  const res = await fetch(`/api/cases/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  const data = await res.json();
  if (!res.ok) return { error: data.error || "Error al actualizar" };
  return data.case;
}

export async function deleteCase(id: string): Promise<boolean> {
  const res = await fetch(`/api/cases/${id}`, { method: "DELETE" });
  return res.ok;
}

export function emptyCase(): CaseDraft {
  return {
    name: "",
    identification: "",
    country: "",
    caseName: "",
    photo: "",
    active: true,
    progress: 0,
    currentStage: 0,
    birthDate: "",
    caseDate: "",
  };
}
