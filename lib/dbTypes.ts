// Tipos compartidos entre cliente y servidor

export type CaseRow = {
  id: string;
  name: string;
  identification: string;
  country: string;
  case_name: string;
  photo: string | null;
  active: boolean;
  progress: number;
  current_stage: number;
  birth_date: string | null;
  case_date: string | null;
  created_at: string;
  updated_at: string;
};

export type UserRow = {
  id: string;
  username: string;
  password_hash: string;
  password_salt: string;
  code: string;
  full_name: string | null;
  case_id: string | null;
  created_at: string;
  updated_at: string;
};

// === Tipos para el cliente (sin info sensible) ===

export type CaseRecord = {
  id: string;
  name: string;
  identification: string;
  country: string;
  caseName: string;
  photo: string;
  active: boolean;
  progress: number;
  currentStage: number;
  birthDate?: string;
  caseDate?: string;
  createdAt: number;
  updatedAt: number;
};

export type UserRecord = {
  id: string;
  username: string;
  code: string;
  fullName?: string;
  caseId: string | null;
  createdAt: number;
  updatedAt: number;
};

// Conversores

export function rowToCase(r: CaseRow): CaseRecord {
  return {
    id: r.id,
    name: r.name,
    identification: r.identification,
    country: r.country,
    caseName: r.case_name,
    photo: r.photo || "",
    active: r.active,
    progress: r.progress,
    currentStage: r.current_stage,
    birthDate: r.birth_date || undefined,
    caseDate: r.case_date || undefined,
    createdAt: new Date(r.created_at).getTime(),
    updatedAt: new Date(r.updated_at).getTime(),
  };
}

export function rowToUser(r: UserRow): UserRecord {
  return {
    id: r.id,
    username: r.username,
    code: r.code,
    fullName: r.full_name || undefined,
    caseId: r.case_id,
    createdAt: new Date(r.created_at).getTime(),
    updatedAt: new Date(r.updated_at).getTime(),
  };
}
