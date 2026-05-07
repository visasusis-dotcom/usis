export type CaseRecord = {
  id: string;
  photo: string;
  name: string;
  identification: string;
  country: string;
  caseName: string;
  active: boolean;
  progress: number;
  currentStage: number;
  birthDate?: string;
  caseDate?: string;
  createdAt: number;
  updatedAt: number;
};

const KEY = "visas-edu:cases";

function isBrowser() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function getAllCases(): CaseRecord[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persist(cases: CaseRecord[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEY, JSON.stringify(cases));
}

export function getCaseById(id: string): CaseRecord | undefined {
  return getAllCases().find((c) => c.id === id);
}

export function createCase(
  data: Omit<CaseRecord, "id" | "createdAt" | "updatedAt">
): CaseRecord {
  const now = Date.now();
  const id = `c-${now.toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const record: CaseRecord = { ...data, id, createdAt: now, updatedAt: now };
  const cases = getAllCases();
  cases.unshift(record);
  persist(cases);
  return record;
}

export function updateCase(
  id: string,
  patch: Partial<Omit<CaseRecord, "id" | "createdAt">>
): CaseRecord | undefined {
  const cases = getAllCases();
  const i = cases.findIndex((c) => c.id === id);
  if (i === -1) return undefined;
  cases[i] = { ...cases[i], ...patch, updatedAt: Date.now() };
  persist(cases);
  return cases[i];
}

export function deleteCase(id: string): boolean {
  const cases = getAllCases();
  const next = cases.filter((c) => c.id !== id);
  if (next.length === cases.length) return false;
  persist(next);
  return true;
}

export function emptyCase(): Omit<CaseRecord, "id" | "createdAt" | "updatedAt"> {
  return {
    photo: "",
    name: "",
    identification: "",
    country: "",
    caseName: "",
    active: true,
    progress: 0,
    currentStage: 0,
    birthDate: "",
    caseDate: "",
  };
}
