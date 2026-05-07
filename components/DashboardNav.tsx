"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/dashboard", label: "Casos" },
  { href: "/dashboard/usuarios", label: "Usuarios" },
];

export default function DashboardNav() {
  const pathname = usePathname() || "";
  return (
    <div className="bg-slate-800 border-t border-slate-800">
      <div className="container-base flex gap-1">
        {TABS.map((t) => {
          const active =
            pathname === t.href ||
            (t.href !== "/dashboard" && pathname.startsWith(t.href));
          return (
            <Link
              key={t.href}
              href={t.href}
              className={`px-4 py-2.5 text-sm no-underline border-b-2 ${
                active
                  ? "border-accent-500 text-white font-semibold"
                  : "border-transparent text-slate-300 hover:text-white"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
