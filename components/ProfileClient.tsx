"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession, clearSession, type Session } from "@/lib/session";
import { getCaseById, type CaseRecord } from "@/lib/casesStore";
import UserProfileCard from "@/components/UserProfileCard";

export default function ProfileClient({ locale }: { locale: string }) {
  const router = useRouter();
  const [session, setSessionState] = useState<Session | null>(null);
  const [caseRec, setCaseRec] = useState<CaseRecord | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      router.replace(`/${locale}/verificar`);
      return;
    }
    const c = getCaseById(s.caseId);
    if (!c) {
      clearSession();
      router.replace(`/${locale}/verificar`);
      return;
    }
    setSessionState(s);
    setCaseRec(c);
    setHydrated(true);
  }, [router, locale]);

  if (!hydrated || !caseRec || !session) {
    return <p className="text-slate-500 text-center">Cargando…</p>;
  }

  return (
    <div className="space-y-4">
      <div className="max-w-md mx-auto flex justify-between items-center bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm">
        <span className="text-slate-600">
          Sesión: <strong className="font-mono">{session.username}</strong>
        </span>
        <button
          onClick={() => {
            clearSession();
            router.replace(`/${locale}`);
          }}
          className="text-red-600 hover:underline font-semibold"
        >
          Cerrar sesión
        </button>
      </div>

      <UserProfileCard data={caseRec} />
    </div>
  );
}
