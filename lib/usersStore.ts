export type UserRecord = {
  id: string;
  username: string;
  passwordHash: string;
  code: string;
  caseId: string;
  fullName?: string;
  createdAt: number;
  updatedAt: number;
};

const KEY = "visas-edu:users";

function isBrowser() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function getAllUsers(): UserRecord[] {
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

function persist(users: UserRecord[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEY, JSON.stringify(users));
}

export async function hashPassword(plain: string): Promise<string> {
  const buf = new TextEncoder().encode(plain);
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function getUserById(id: string): UserRecord | undefined {
  return getAllUsers().find((u) => u.id === id);
}

export function getUserByUsername(username: string): UserRecord | undefined {
  const u = username.trim().toLowerCase();
  return getAllUsers().find((x) => x.username.toLowerCase() === u);
}

export async function createUser(data: {
  username: string;
  password: string;
  code: string;
  caseId: string;
  fullName?: string;
}): Promise<UserRecord | { error: string }> {
  const username = data.username.trim();
  if (!username) return { error: "El usuario es obligatorio." };
  if (!data.password || data.password.length < 4) {
    return { error: "La contraseña debe tener al menos 4 caracteres." };
  }
  if (getUserByUsername(username)) {
    return { error: "Ya existe un usuario con ese nombre." };
  }
  const now = Date.now();
  const id = `u-${now.toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const passwordHash = await hashPassword(data.password);
  const record: UserRecord = {
    id,
    username,
    passwordHash,
    code: data.code.trim(),
    caseId: data.caseId,
    fullName: data.fullName?.trim() || undefined,
    createdAt: now,
    updatedAt: now,
  };
  const users = getAllUsers();
  users.unshift(record);
  persist(users);
  return record;
}

export async function updateUser(
  id: string,
  patch: {
    username?: string;
    password?: string;
    code?: string;
    caseId?: string;
    fullName?: string;
  }
): Promise<UserRecord | undefined | { error: string }> {
  const users = getAllUsers();
  const i = users.findIndex((u) => u.id === id);
  if (i === -1) return undefined;
  const next = { ...users[i] };

  if (patch.username !== undefined) {
    const newUsername = patch.username.trim();
    if (!newUsername) return { error: "El usuario es obligatorio." };
    const existing = getUserByUsername(newUsername);
    if (existing && existing.id !== id) {
      return { error: "Ya existe un usuario con ese nombre." };
    }
    next.username = newUsername;
  }
  if (patch.password) {
    if (patch.password.length < 4) {
      return { error: "La contraseña debe tener al menos 4 caracteres." };
    }
    next.passwordHash = await hashPassword(patch.password);
  }
  if (patch.code !== undefined) next.code = patch.code.trim();
  if (patch.caseId !== undefined) next.caseId = patch.caseId;
  if (patch.fullName !== undefined) next.fullName = patch.fullName.trim() || undefined;
  next.updatedAt = Date.now();
  users[i] = next;
  persist(users);
  return next;
}

export function deleteUser(id: string): boolean {
  const users = getAllUsers();
  const next = users.filter((u) => u.id !== id);
  if (next.length === users.length) return false;
  persist(next);
  return true;
}

export async function authenticate(
  username: string,
  password: string,
  code?: string
): Promise<UserRecord | null> {
  const u = getUserByUsername(username);
  if (!u) return null;
  const hash = await hashPassword(password);
  if (u.passwordHash !== hash) return null;
  if (code !== undefined && code.trim() !== "" && u.code !== code.trim()) {
    return null;
  }
  return u;
}
