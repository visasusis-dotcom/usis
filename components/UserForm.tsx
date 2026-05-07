"use client";

import { useState } from "react";
import type { CaseRecord } from "@/lib/casesStore";

export type UserDraft = {
  username: string;
  password: string;
  code: string;
  caseId: string;
  fullName: string;
};

export default function UserForm({
  initial,
  cases,
  isEditing,
  onSubmit,
  onCancel,
  submitLabel,
  error,
}: {
  initial: UserDraft;
  cases: CaseRecord[];
  isEditing: boolean;
  onSubmit: (d: UserDraft) => void;
  onCancel: () => void;
  submitLabel: string;
  error?: string | null;
}) {
  const [d, setD] = useState<UserDraft>(initial);
  const [showPwd, setShowPwd] = useState(false);

  function set<K extends keyof UserDraft>(k: K, v: UserDraft[K]) {
    setD((p) => ({ ...p, [k]: v }));
  }

  function generateCode() {
    const c = Math.random().toString(36).slice(2, 8).toUpperCase();
    set("code", c);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(d);
      }}
      className="space-y-4"
    >
      {error && (
        <div className="callout callout-warn text-sm">⚠️ {error}</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs font-semibold text-slate-600 mb-1">
            Usuario <span className="text-red-500">*</span>
          </span>
          <input
            type="text"
            required
            value={d.username}
            onChange={(e) => set("username", e.target.value)}
            className="input"
            autoComplete="off"
            placeholder="ej: sergio.lopez"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-slate-600 mb-1">
            Contraseña{" "}
            {!isEditing && <span className="text-red-500">*</span>}
            {isEditing && (
              <span className="text-slate-400 font-normal">
                {" "}(dejar vacío para no cambiar)
              </span>
            )}
          </span>
          <div className="flex gap-1">
            <input
              type={showPwd ? "text" : "password"}
              required={!isEditing}
              value={d.password}
              onChange={(e) => set("password", e.target.value)}
              className="input"
              autoComplete="new-password"
              minLength={isEditing ? 0 : 4}
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              className="px-3 py-2 rounded-md border border-slate-300 text-xs text-slate-600 hover:bg-slate-100"
            >
              {showPwd ? "Ocultar" : "Mostrar"}
            </button>
          </div>
        </label>

        <label className="block md:col-span-2">
          <span className="block text-xs font-semibold text-slate-600 mb-1">
            Nombre completo (opcional)
          </span>
          <input
            type="text"
            value={d.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            className="input"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-slate-600 mb-1">
            Código asignado <span className="text-red-500">*</span>
          </span>
          <div className="flex gap-1">
            <input
              type="text"
              required
              value={d.code}
              onChange={(e) => set("code", e.target.value.toUpperCase())}
              className="input font-mono"
              placeholder="LOLS810813"
            />
            <button
              type="button"
              onClick={generateCode}
              className="px-3 py-2 rounded-md border border-slate-300 text-xs text-slate-600 hover:bg-slate-100 whitespace-nowrap"
            >
              Generar
            </button>
          </div>
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-slate-600 mb-1">
            Caso vinculado <span className="text-red-500">*</span>
          </span>
          <select
            required
            value={d.caseId}
            onChange={(e) => set("caseId", e.target.value)}
            className="input"
          >
            <option value="">— Selecciona un caso —</option>
            {cases.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.caseName}
              </option>
            ))}
          </select>
          {cases.length === 0 && (
            <p className="text-xs text-amber-700 mt-1">
              No hay casos. Crea primero un caso en la pestaña <strong>Casos</strong>.
            </p>
          )}
        </label>
      </div>

      <div className="flex gap-2 pt-2">
        <button type="submit" className="btn-primary">
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
