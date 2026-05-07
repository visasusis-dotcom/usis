"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales } from "@/lib/i18n";

export default function LangSwitcher({ locale }: { locale: string }) {
  const pathname = usePathname() || "/";
  const segments = pathname.split("/").filter(Boolean);
  const rest = segments.slice(1).join("/");

  return (
    <div className="flex items-center text-sm font-medium border border-slate-300 rounded-md overflow-hidden">
      {locales.map((l) => {
        const href = `/${l}${rest ? "/" + rest : ""}`;
        const active = l === locale;
        return (
          <Link
            key={l}
            href={href}
            className={`px-2.5 py-1 no-underline ${
              active
                ? "bg-brand-600 text-white"
                : "text-slate-700 hover:bg-brand-50"
            }`}
          >
            {l.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
