"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchSession, logout, type ClientSession } from "@/lib/session";
import UserProfileCard from "@/components/UserProfileCard";

export default function ProfileClient({ locale }: { locale: string }) {
  const router = useRouter();
  const [session, setSession] = useState<ClientSession | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    (async () => {
      const s = await fetchSession();
      if (!s || !s.case) {
        router.replace(`/${locale}/verificar`);
        return;
      }
      setSession(s);
      setHydrated(true);
    })();
  }, [router, locale]);

  if (!hydrated || !session || !session.case) {
    return <p className="text-slate-500 text-center">Cargando…</p>;
  }

  return (
    <div className="space-y-4">
      <div className="max-w-md mx-auto flex justify-between items-center bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm">
        <span className="text-slate-600">
          Sesión: <strong className="font-mono">{session.user.username}</strong>
        </span>
        <button
          onClick={async () => {
            await logout();
            router.replace(`/${locale}`);
            router.refresh();
          }}
          className="text-red-600 hover:underline font-semibold"
        >
          Cerrar sesión
        </button>
      </div>

      <UserProfileCard data={session.case} />
    </div>
  );
}
