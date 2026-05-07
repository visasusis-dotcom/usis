"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Dict } from "@/lib/i18n";
import { caseData as fallback } from "@/lib/caseData";
import { getCaseById } from "@/lib/casesStore";
import CaseCard from "@/components/CaseCard";
import { whatsappLink } from "@/lib/contact";

type CardData = {
  photo: string;
  name: string;
  id: string;
  country: string;
  caseName: string;
  active: boolean;
  progress: number;
  currentStage: number;
};

export default function MyCaseClient({
  dict,
  locale,
}: {
  dict: Dict;
  locale: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [data, setData] = useState<CardData | null>(null);
  const [source, setSource] = useState<"dashboard" | "quiz" | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const id = searchParams.get("id");
    const visa = searchParams.get("visa");
    const name = searchParams.get("name");

    if (id) {
      getCaseById(id).then((c) => {
        if (c) {
          setData({
            photo: c.photo || fallback.photo,
            name: c.name,
            id: c.identification,
            country: c.country,
            caseName: c.caseName,
            active: c.active,
            progress: c.progress,
            currentStage: c.currentStage,
          });
          setSource("dashboard");
          setHydrated(true);
        } else if (visa) {
          fallbackToQuiz();
        } else {
          router.replace(`/${locale}/cuestionario`);
        }
      });
      return;
    }

    if (visa) {
      fallbackToQuiz();
      return;
    }

    router.replace(`/${locale}/cuestionario`);

    function fallbackToQuiz() {
      setData({
        photo: fallback.photo,
        name: fallback.name,
        id: fallback.id,
        country: fallback.country,
        caseName: name || fallback.caseName,
        active: true,
        progress: fallback.progress,
        currentStage: fallback.currentStage,
      });
      setSource("quiz");
      setHydrated(true);
    }
  }, [searchParams, router, locale]);

  if (!hydrated || !data) {
    return <p className="text-slate-500">Cargando…</p>;
  }

  return (
    <>
      {source === "quiz" && (
        <div className="callout mb-6">✅ {dict.pages.quiz.processStarted}</div>
      )}
      {source === "dashboard" && (
        <div className="callout mb-6 flex items-center justify-between gap-3 flex-wrap">
          <span>📁 Caso cargado desde el panel administrativo.</span>
          <Link
            href="/dashboard"
            className="text-brand-600 font-semibold no-underline hover:underline text-sm"
          >
            Ir al dashboard →
          </Link>
        </div>
      )}
      <CaseCard data={data} dict={dict} />

      <div className="mt-6 bg-white border border-slate-200 rounded-xl p-5 text-center shadow-sm">
        <h3 className="text-base font-semibold text-slate-800 mt-0 mb-2">
          {locale === "en"
            ? "Need help with your process?"
            : "¿Necesitas ayuda con tu proceso?"}
        </h3>
        <p className="text-sm text-slate-600 mb-4">
          {locale === "en"
            ? "Talk to an immigration attorney now via WhatsApp."
            : "Habla con un abogado de inmigración por WhatsApp."}
        </p>
        <a
          href={whatsappLink(
            locale,
            locale === "en"
              ? `Hi, I started my process for "${data.caseName}" and need legal advice.`
              : `Hola, inicié mi proceso de "${data.caseName}" y necesito asesoría legal.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold px-5 py-2.5 rounded-lg no-underline shadow-sm"
        >
          <svg
            viewBox="0 0 32 32"
            aria-hidden="true"
            className="w-5 h-5 fill-current"
          >
            <path d="M19.11 17.06c-.27-.13-1.59-.78-1.83-.87-.25-.09-.43-.13-.6.13-.18.27-.7.87-.85 1.05-.16.18-.31.2-.58.07-.27-.13-1.13-.42-2.16-1.33-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.83-1.99-.22-.52-.44-.45-.6-.46l-.51-.01c-.18 0-.47.07-.71.34-.25.27-.93.91-.93 2.21 0 1.3.95 2.55 1.08 2.73.13.18 1.86 2.84 4.51 3.98.63.27 1.12.43 1.5.55.63.2 1.21.17 1.66.1.51-.08 1.59-.65 1.81-1.27.22-.62.22-1.16.16-1.27-.07-.11-.25-.18-.52-.31zM16.05 4C9.94 4 5 8.94 5 15.05c0 1.95.51 3.86 1.48 5.54L5 27l6.6-1.73c1.62.88 3.45 1.34 5.32 1.34h.01c6.11 0 11.05-4.94 11.05-11.05S22.16 4 16.05 4zm0 20.21h-.01c-1.67 0-3.31-.45-4.74-1.3l-.34-.2-3.92 1.03 1.05-3.82-.22-.35a9.13 9.13 0 0 1-1.41-4.92c0-5.05 4.11-9.16 9.17-9.16 2.45 0 4.75.95 6.48 2.69a9.07 9.07 0 0 1 2.68 6.48c0 5.05-4.11 9.16-9.17 9.16z" />
          </svg>
          {locale === "en"
            ? "Contact a lawyer on WhatsApp"
            : "Contactar un abogado por WhatsApp"}
        </a>
      </div>
    </>
  );
}
