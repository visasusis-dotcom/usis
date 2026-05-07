"use client";

import { useRef, useState } from "react";
import type { CaseRecord } from "@/lib/casesStore";

const STAGES = ["Recepción", "Biométricos", "Revisión", "Entrevista", "Decisión"];

type Draft = Omit<CaseRecord, "id" | "createdAt" | "updatedAt">;

export default function CaseForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel,
}: {
  initial: Draft;
  onSubmit: (draft: Draft) => void;
  onCancel: () => void;
  submitLabel: string;
}) {
  const [d, setD] = useState<Draft>(initial);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function set<K extends keyof Draft>(k: K, v: Draft[K]) {
    setD((prev) => ({ ...prev, [k]: v }));
  }

  async function handleFile(file: File) {
    setUploadError(null);
    if (!file.type.startsWith("image/")) {
      setUploadError("El archivo debe ser una imagen.");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setUploadError("La imagen supera 3 MB. Usa una más pequeña.");
      return;
    }
    setUploading(true);
    try {
      const dataUrl = await readFileAsDataURL(file);
      const compressed = await compressImage(dataUrl, 800, 0.82);
      set("photo", compressed);
    } catch {
      setUploadError("No se pudo cargar la imagen.");
    } finally {
      setUploading(false);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({
      ...d,
      progress: Math.max(0, Math.min(100, Number(d.progress) || 0)),
      currentStage: Math.max(0, Math.min(STAGES.length - 1, Number(d.currentStage) || 0)),
    });
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Nombre completo" required>
          <input
            type="text"
            required
            value={d.name}
            onChange={(e) => set("name", e.target.value)}
            className="input"
          />
        </Field>
        <Field label="Identificación" required>
          <input
            type="text"
            required
            value={d.identification}
            onChange={(e) => set("identification", e.target.value)}
            className="input font-mono"
          />
        </Field>
        <Field label="País de origen" required>
          <input
            type="text"
            required
            value={d.country}
            onChange={(e) => set("country", e.target.value)}
            className="input"
          />
        </Field>
        <Field label="Nombre del caso" required>
          <input
            type="text"
            required
            value={d.caseName}
            onChange={(e) => set("caseName", e.target.value)}
            className="input"
            placeholder="Ej: Petición I-130 — Familiar inmediato"
          />
        </Field>
        <Field label="Foto">
          <div className="flex items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="px-3 py-2 rounded-md border border-slate-300 bg-white text-sm text-slate-700 hover:bg-slate-100"
            >
              {uploading
                ? "Cargando…"
                : d.photo
                ? "📷 Cambiar foto"
                : "📷 Subir desde galería"}
            </button>
            {d.photo && (
              <button
                type="button"
                onClick={() => set("photo", "")}
                className="px-3 py-2 rounded-md border border-red-200 text-sm text-red-700 hover:bg-red-50"
              >
                Quitar
              </button>
            )}
          </div>
          {uploadError && (
            <p className="text-xs text-red-600 mt-1">{uploadError}</p>
          )}
        </Field>
        <Field label="Fecha de nacimiento">
          <input
            type="date"
            value={d.birthDate || ""}
            onChange={(e) => set("birthDate", e.target.value)}
            className="input"
          />
        </Field>
        <Field label="Fecha del caso">
          <input
            type="date"
            value={d.caseDate || ""}
            onChange={(e) => set("caseDate", e.target.value)}
            className="input"
          />
        </Field>
        <Field label="Caso activo">
          <label className="flex items-center gap-2 mt-1.5">
            <input
              type="checkbox"
              checked={d.active}
              onChange={(e) => set("active", e.target.checked)}
              className="w-4 h-4 accent-brand-500"
            />
            <span className="text-sm text-slate-700">
              {d.active ? "Activo" : "Cerrado"}
            </span>
          </label>
        </Field>
        <Field label={`Avance: ${d.progress}%`}>
          <input
            type="range"
            min={0}
            max={100}
            value={d.progress}
            onChange={(e) => set("progress", Number(e.target.value))}
            className="w-full accent-brand-500"
          />
        </Field>
        <Field label="Etapa actual">
          <select
            value={d.currentStage}
            onChange={(e) => set("currentStage", Number(e.target.value))}
            className="input"
          >
            {STAGES.map((s, i) => (
              <option key={i} value={i}>
                {i + 1}. {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {d.photo && (
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <span>Vista previa:</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={d.photo}
            alt=""
            className="w-14 h-14 rounded-full object-cover border border-slate-300"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.opacity = "0.3";
            }}
          />
        </div>
      )}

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

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-slate-600 mb-1">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      {children}
    </label>
  );
}

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result || ""));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

function compressImage(
  dataUrl: string,
  maxWidth: number,
  quality: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const ratio = img.width > maxWidth ? maxWidth / img.width : 1;
      const w = Math.round(img.width * ratio);
      const h = Math.round(img.height * ratio);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("no ctx"));
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => reject(new Error("load fail"));
    img.src = dataUrl;
  });
}
