"use client";

import { useEffect, useState } from "react";
import {
  UserRecord,
  createUser,
  deleteUser,
  getAllUsers,
  updateUser,
} from "@/lib/usersStore";
import { CaseRecord, getAllCases } from "@/lib/casesStore";
import UserForm, { UserDraft } from "@/components/UserForm";

type Mode = { kind: "list" } | { kind: "new" } | { kind: "edit"; id: string };

export default function UsersPage() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [mode, setMode] = useState<Mode>({ kind: "list" });
  const [hydrated, setHydrated] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    refresh().then(() => setHydrated(true));
  }, []);

  async function refresh() {
    const [u, c] = await Promise.all([getAllUsers(), getAllCases()]);
    setUsers(u);
    setCases(c);
  }

  if (!hydrated) return <p className="text-slate-500">Cargando…</p>;

  if (mode.kind === "new") {
    return (
      <Section title="Nuevo usuario">
        <UserForm
          initial={{ username: "", password: "", code: "", caseId: "", fullName: "" }}
          cases={cases}
          isEditing={false}
          submitLabel={busy ? "Creando…" : "Crear usuario"}
          error={error}
          onSubmit={async (d: UserDraft) => {
            setBusy(true);
            setError(null);
            const r = await createUser({
              username: d.username,
              password: d.password,
              code: d.code,
              caseId: d.caseId,
              fullName: d.fullName,
            });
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
    const u = users.find((x) => x.id === mode.id);
    if (!u) {
      return (
        <Section title="Usuario no encontrado">
          <button onClick={() => setMode({ kind: "list" })} className="btn-primary">
            Volver
          </button>
        </Section>
      );
    }
    return (
      <Section title={`Editar usuario: ${u.username}`}>
        <UserForm
          initial={{
            username: u.username,
            password: "",
            code: u.code,
            caseId: u.caseId || "",
            fullName: u.fullName || "",
          }}
          cases={cases}
          isEditing={true}
          submitLabel={busy ? "Guardando…" : "Guardar cambios"}
          error={error}
          onSubmit={async (d: UserDraft) => {
            setBusy(true);
            setError(null);
            const patch: Parameters<typeof updateUser>[1] = {
              username: d.username,
              code: d.code,
              caseId: d.caseId,
              fullName: d.fullName,
            };
            if (d.password) patch.password = d.password;
            const r = await updateUser(u.id, patch);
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
          <h1 className="text-2xl font-bold text-slate-900 m-0">Usuarios</h1>
          <p className="text-sm text-slate-500 m-0">
            {users.length} {users.length === 1 ? "usuario" : "usuarios"} registrados
          </p>
        </div>
        <button onClick={() => setMode({ kind: "new" })} className="btn-accent">
          + Nuevo usuario
        </button>
      </div>

      <div className="callout callout-warn text-sm mb-6">
        🔐 Los usuarios podrán verificar su estado en{" "}
        <a href="/es/verificar" target="_blank" className="underline font-semibold">
          /es/verificar
        </a>{" "}
        usando su <strong>usuario</strong>, <strong>contraseña</strong> y el{" "}
        <strong>código</strong> que les asignes.
      </div>

      {users.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center text-slate-500">
          No hay usuarios. Crea el primero con <strong>+ Nuevo usuario</strong>.
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left px-4 py-3">Usuario</th>
                <th className="text-left px-4 py-3">Nombre</th>
                <th className="text-left px-4 py-3">Código</th>
                <th className="text-left px-4 py-3">Caso vinculado</th>
                <th className="text-right px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => {
                const c = cases.find((x) => x.id === u.caseId);
                return (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-slate-900">
                      {u.username}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {u.fullName || c?.name || "—"}
                    </td>
                    <td className="px-4 py-3 font-mono text-brand-600 font-semibold">
                      {u.code}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {c ? (
                        <span>
                          {c.caseName}{" "}
                          <span
                            className={`ml-1 inline-block w-2 h-2 rounded-full ${
                              c.active ? "bg-green-500" : "bg-slate-400"
                            }`}
                          />
                        </span>
                      ) : (
                        <span className="text-red-600">⚠ sin caso</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right space-x-1">
                      <button
                        onClick={() => setMode({ kind: "edit", id: u.id })}
                        className="text-xs font-semibold text-slate-700 px-3 py-1 rounded-md border border-slate-300 hover:bg-slate-50"
                      >
                        Editar
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm(`¿Eliminar al usuario ${u.username}?`)) {
                            await deleteUser(u.id);
                            await refresh();
                          }
                        }}
                        className="text-xs font-semibold text-red-700 px-3 py-1 rounded-md border border-red-200 hover:bg-red-50"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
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
