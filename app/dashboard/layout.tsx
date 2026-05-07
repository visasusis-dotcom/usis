import "../globals.css";
import Link from "next/link";
import type { Metadata } from "next";
import DashboardNav from "@/components/DashboardNav";

export const metadata: Metadata = {
  title: "Dashboard — Guía Educativa",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-slate-100 min-h-screen">
        <header className="bg-slate-900 text-white border-b border-slate-800">
          <div className="container-base flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <span className="bg-accent-500 text-slate-900 w-9 h-9 grid place-items-center rounded-md font-bold">
                ⚙
              </span>
              <div className="leading-tight">
                <strong className="block text-white">Dashboard</strong>
                <small className="text-slate-400 text-xs">
                  Administración
                </small>
              </div>
            </div>
            <Link
              href="/es"
              className="px-3 py-1.5 rounded-md border border-slate-700 hover:bg-slate-800 text-slate-200 no-underline text-sm"
            >
              ← Volver al sitio
            </Link>
          </div>
          <DashboardNav />
        </header>
        <main className="container-base py-8">{children}</main>
      </body>
    </html>
  );
}
