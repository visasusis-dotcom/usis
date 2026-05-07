"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Dict } from "@/lib/i18n";

const SEARCH_MAP: { kw: string[]; path: string }[] = [
  { kw: ["h1b", "h-1b", "trabajo especializado", "specialty"], path: "/visas-trabajo#h1b" },
  { kw: ["l1", "l-1", "transferencia", "transfer"], path: "/visas-trabajo#l1" },
  { kw: ["o1", "o-1", "extraordinaria", "extraordinary"], path: "/visas-trabajo#o1" },
  { kw: ["tn", "usmca", "t-mec"], path: "/visas-trabajo#tn" },
  { kw: ["b1", "b2", "b-1", "b-2", "turismo", "tourism", "negocios", "business"], path: "/visas-turismo-estudio#b" },
  { kw: ["f1", "f-1", "estudiante", "student"], path: "/visas-turismo-estudio#f1" },
  { kw: ["j1", "j-1", "intercambio", "exchange"], path: "/visas-turismo-estudio#j1" },
  { kw: ["m1", "m-1", "vocacional", "vocational"], path: "/visas-turismo-estudio#m1" },
  { kw: ["green card", "tarjeta verde", "residencia", "residency", "i-485", "aos"], path: "/residencia#green-card" },
  { kw: ["dv", "loteria", "lotería", "lottery", "diversidad", "diversity"], path: "/residencia#dv" },
  { kw: ["eb1", "eb2", "eb3", "eb4", "eb5", "empleo", "employment"], path: "/residencia#empleo" },
  { kw: ["familia", "family", "i-130"], path: "/residencia#familia" },
  { kw: ["ciudadania", "ciudadanía", "citizenship", "naturalizacion", "naturalización", "naturalization", "n-400"], path: "/ciudadania#naturalizacion" },
  { kw: ["civico", "cívico", "civics", "examen", "exam"], path: "/ciudadania#examen" },
  { kw: ["asilo", "asylum", "refugio", "refuge", "i-589"], path: "/asilo" },
  { kw: ["glosario", "glossary"], path: "/glosario" },
  { kw: ["faq", "pregunta", "question"], path: "/faq" },
];

export default function Hero({ dict, locale }: { dict: Dict; locale: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = q.toLowerCase().trim();
    if (!text) return;
    for (const item of SEARCH_MAP) {
      if (item.kw.some((k) => text.includes(k))) {
        router.push(`/${locale}${item.path}`);
        return;
      }
    }
    alert(dict.hero.notFound);
  }

  return (
    <section className="bg-gradient-to-br from-brand-600 via-brand-500 to-sky-500 text-white py-14">
      <div className="container-base">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-3 text-white">
          {dict.hero.title}
        </h1>
        <p className="text-lg opacity-95 max-w-2xl mb-6">{dict.hero.lead}</p>

        <form
          role="search"
          onSubmit={onSubmit}
          className="flex gap-2 bg-white rounded-xl p-1.5 max-w-2xl shadow-xl"
        >
          <label htmlFor="hero-q" className="sr-only">
            {dict.hero.searchPlaceholder}
          </label>
          <input
            id="hero-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={dict.hero.searchPlaceholder}
            className="flex-1 border-0 outline-none px-4 py-2.5 text-slate-900 bg-transparent"
            autoComplete="off"
          />
          <button
            type="submit"
            className="bg-accent-500 hover:bg-accent-600 text-slate-900 font-semibold rounded-lg px-5"
          >
            {dict.hero.searchBtn}
          </button>
        </form>

        <div className="mt-5 flex flex-wrap gap-2 items-center text-sm opacity-95">
          <span>{dict.hero.popular}</span>
          {[
            { label: "H-1B", path: "/visas-trabajo#h1b" },
            { label: "F-1", path: "/visas-turismo-estudio#f1" },
            { label: "Green Card", path: "/residencia#green-card" },
            { label: "N-400", path: "/ciudadania#naturalizacion" },
            { label: dict.nav.asylum, path: "/asilo" },
          ].map((b) => (
            <Link
              key={b.label}
              href={`/${locale}${b.path}`}
              className="bg-white/15 border border-white/25 rounded-full px-3 py-1 text-white no-underline hover:bg-white/25"
            >
              {b.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
