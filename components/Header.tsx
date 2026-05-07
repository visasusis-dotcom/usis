"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import type { Dict } from "@/lib/i18n";
import LangSwitcher from "./LangSwitcher";

export default function Header({ dict, locale }: { dict: Dict; locale: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "";

  const links = [
    { href: `/${locale}/visas-trabajo`, label: dict.nav.work },
    { href: `/${locale}/visas-turismo-estudio`, label: dict.nav.study },
    { href: `/${locale}/residencia`, label: dict.nav.residence },
    { href: `/${locale}/ciudadania`, label: dict.nav.citizenship },
    { href: `/${locale}/asilo`, label: dict.nav.asylum },
    { href: `/${locale}/glosario`, label: dict.nav.glossary },
    { href: `/${locale}/faq`, label: dict.nav.faq },
    { href: `/${locale}/cuestionario`, label: dict.nav.quiz, accent: true },
    { href: `/${locale}/verificar`, label: "Verificar estado de mi proceso", verify: true },
  ];

  return (
    <header className="bg-white border-b-[3px] border-brand-600 sticky top-0 z-50 shadow-sm">
      <div className="container-base flex items-center justify-between gap-4 py-3 relative">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 no-underline text-inherit"
          aria-label={dict.nav.home}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt={`${dict.meta.siteName} — ${dict.meta.tagline}`}
            className="h-12 w-auto"
          />
        </Link>

        <nav
          aria-label="Main"
          className={`${
            open
              ? "absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-md md:shadow-none p-4 md:p-0 md:relative md:flex"
              : "hidden md:flex"
          } items-center`}
        >
          <ul className="flex flex-col md:flex-row md:flex-wrap gap-1">
            {links.map((l) => {
              const active = pathname === l.href || pathname.startsWith(l.href + "/");
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block px-3 py-2 rounded-md text-sm font-medium no-underline ${
                      l.accent
                        ? "bg-accent-500 text-slate-900 hover:bg-accent-600"
                        : l.verify
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : active
                        ? "bg-brand-50 text-brand-600"
                        : "text-slate-800 hover:bg-brand-50 hover:text-brand-600"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitcher locale={locale} />
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden border border-slate-300 rounded-md px-2.5 py-1 text-xl"
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
