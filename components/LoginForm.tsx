"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm({ locale }: { locale: string }) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, code }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo iniciar sesión.");
        setBusy(false);
        return;
      }
      router.push(`/${locale}/perfil`);
      router.refresh();
    } catch {
      setError("Error de conexión. Intenta de nuevo.");
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 max-w-md mx-auto shadow-sm"
    >
      <h2 className="text-xl font-bold text-brand-600 mb-1 mt-0">
        Verifica tu estado
      </h2>
      <p className="text-sm text-slate-600 mb-5">
        Ingresa con el usuario, contraseña y código que te asignaron.
      </p>

      {error && (
        <div className="callout callout-warn text-sm mb-4">⚠️ {error}</div>
      )}

      <label className="block mb-3">
        <span className="block text-xs font-semibold text-slate-600 mb-1">
          Usuario
        </span>
        <input
          type="text"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="input"
          autoComplete="username"
          autoFocus
        />
      </label>

      <label className="block mb-3">
        <span className="block text-xs font-semibold text-slate-600 mb-1">
          Contraseña
        </span>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
          autoComplete="current-password"
        />
      </label>

      <label className="block mb-5">
        <span className="block text-xs font-semibold text-slate-600 mb-1">
          Código asignado
        </span>
        <input
          type="text"
          required
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          className="input font-mono"
          placeholder="LOLS810813"
        />
      </label>

      <button
        type="submit"
        disabled={busy}
        className="btn-primary w-full disabled:opacity-50"
      >
        {busy ? "Verificando…" : "Iniciar sesión"}
      </button>
    </form>
  );
}
