"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CaseRecord,
  createCase,
  deleteCase,
  emptyCase,
  getAllCases,
  updateCase,
} from "@/lib/casesStore";
import CaseForm from "@/components/CaseForm";

const STAGES = ["Recepción", "Biométricos", "Revisión", "Entrevista", "Decisión"];

type Mode = { kind: "list" } | { kind: "new" } | { kind: "edit"; id: string };

export default function DashboardPage() {
  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [mode, setMode] = useState<Mode>({ kind: "list" });
  const [hydrated, setHydrated] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    refresh().then(() => setHydrated(true));
  }, []);

  async function refresh() {
    setCases(await getAllCases());
  }

  if (!hydrated) {
    return <p className="text-slate-500">Cargando…</p>;
  }

  if (mode.kind === "new") {
    return (
      <Section title="Nuevo caso">
        {error && <div className="callout callout-warn text-sm mb-4">⚠️ {error}</div>}
        <CaseForm
          initial={emptyCase()}
          submitLabel={busy ? "Creando…" : "Crear caso"}
          onSubmit={async (draft) => {
            setBusy(true);
            setError(null);
            const r = await createCase(draft);
            setBusy(false);
            if ("error" in r) {
              setError(r.error);
              return;
            }
            await refresh();
            setMode({ kind: "list" });
          }}
          onCancel={() => {
            setError(null);
            setMode({ kind: "list" });
          }}
        />
      </Section>
    );
  }

  if (mode.kind === "edit") {
    const c = cases.find((x) => x.id === mode.id);
    if (!c) {
      return (
        <Section title="Caso no encontrado">
          <button onClick={() => setMode({ kind: "list" })} className="btn-primary">
            Volver
          </button>
        </Section>
      );
    }
    const initial = {
      photo: c.photo,
      name: c.name,
      identification: c.identification,
      country: c.country,
      caseName: c.caseName,
      active: c.active,
      progress: c.progress,
      currentStage: c.currentStage,
      birthDate: c.birthDate || "",
      caseDate: c.caseDate || "",
    };
    return (
      <Section title={`Editar: ${c.name}`}>
        {error && <div className="callout callout-warn text-sm mb-4">⚠️ {error}</div>}
        <CaseForm
          initial={initial}
          submitLabel={busy ? "Guardando…" : "Guardar cambios"}
          onSubmit={async (draft) => {
            setBusy(true);
            setError(null);
            const r = await updateCase(c.id, draft);
            setBusy(false);
            if ("error" in r) {
              setError(r.error);
              return;
            }
            await refresh();
            setMode({ kind: "list" });
          }}
          onCancel={() => {
            setError(null);
            setMode({ kind: "list" });
          }}
        />
      </Section>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 m-0">Casos</h1>
          <p className="text-sm text-slate-500 m-0">
            {cases.length} {cases.length === 1 ? "caso" : "casos"} registrados
          </p>
        </div>
        <button
          onClick={() => setMode({ kind: "new" })}
          className="btn-accent"
        >
          + Nuevo caso
        </button>
      </div>

      {cases.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center text-slate-500">
          No hay casos. Crea el primero con el botón <strong>+ Nuevo caso</strong>.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {cases.map((c) => (
            <article
              key={c.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col"
            >
              <div className="flex gap-4 p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.photo || "https://placehold.co/120x120?text=%3F"}
                  alt={c.name}
                  className="w-20 h-20 rounded-full object-cover border border-slate-200 bg-slate-100"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "https://placehold.co/120x120?text=%3F";
                  }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-slate-900 truncate m-0">
                      {c.name}
                    </h3>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        c.active
                          ? "bg-green-100 text-green-800"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {c.active ? "ACTIVO" : "CERRADO"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono mb-1">
                    {c.identification}
                  </p>
                  <p className="text-xs text-slate-600 mb-1">📍 {c.country}</p>
                  <p className="text-sm text-slate-700 line-clamp-2">
                    {c.caseName}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-3">
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span>{STAGES[c.currentStage] ?? "—"}</span>
                  <span className="font-bold">{c.progress}%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-500 to-accent-500"
                    style={{ width: `${c.progress}%` }}
                  />
                </div>
              </div>

              <div className="border-t border-slate-100 p-3 flex gap-2 mt-auto">
                <Link
                  href={`/es/mi-caso?id=${c.id}`}
                  target="_blank"
                  className="flex-1 text-center text-xs font-semibold text-brand-600 px-3 py-1.5 rounded-md border border-brand-200 hover:bg-brand-50 no-underline"
                >
                  Ver
                </Link>
                <button
                  onClick={() => setMode({ kind: "edit", id: c.id })}
                  className="flex-1 text-xs font-semibold text-slate-700 px-3 py-1.5 rounded-md border border-slate-300 hover:bg-slate-50"
                >
                  Editar
                </button>
                <button
                  onClick={async () => {
                    if (confirm(`¿Eliminar el caso de ${c.name}?`)) {
                      await deleteCase(c.id);
                      await refresh();
                    }
                  }}
                  className="flex-1 text-xs font-semibold text-red-700 px-3 py-1.5 rounded-md border border-red-200 hover:bg-red-50"
                >
                  Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-3xl">
      <h2 className="text-xl font-bold text-slate-900 m-0 mb-4">{title}</h2>
      {children}
    </div>
  );
}
