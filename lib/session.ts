const KEY = "visas-edu:session";

export type Session = {
  userId: string;
  username: string;
  caseId: string;
  loggedAt: number;
};

function isBrowser() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function getSession(): Session | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setSession(s: Session) {
  if (!isBrowser()) return;
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function clearSession() {
  if (!isBrowser()) return;
  localStorage.removeItem(KEY);
}
