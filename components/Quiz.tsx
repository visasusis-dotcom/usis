"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Dict } from "@/lib/i18n";
import { whatsappLink } from "@/lib/contact";

type Selection = Record<string, number>;

function deriveResults(tags: string[]): string[] {
  const t = new Set(tags);
  const results: string[] = [];

  if (t.has("asylum")) results.push("asylum");

  if (t.has("work")) {
    if (t.has("multinational")) results.push("l1");
    if (t.has("extraordinary")) results.push("o1");
    if (t.has("employer")) results.push("h1b");
  }

  if (t.has("study")) {
    if (t.has("academic")) results.push("f1");
    if (t.has("vocational")) results.push("m1");
    if (t.has("exchange")) results.push("j1");
  }

  if (t.has("tourism")) results.push("b");

  if (t.has("residence")) {
    if (t.has("family-immediate")) results.push("gcFamily");
    if (t.has("family-pref")) results.push("gcFamily");
    if (t.has("employer") || t.has("multinational") || t.has("extraordinary")) {
      results.push("gcEmployment");
    }
    if (results.length === 0) results.push("gcFamily", "gcEmployment");
  }

  return Array.from(new Set(results));
}

export default function Quiz({ dict, locale }: { dict: Dict; locale: string }) {
  const quiz = dict.pages.quiz;
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<Selection>({});
  const [done, setDone] = useState(false);

  const total = quiz.questions.length;
  const current = quiz.questions[step];

  const collectedTags = useMemo(() => {
    return Object.entries(selections).flatMap(([qid, idx]) => {
      const q = quiz.questions.find((qq) => qq.id === qid);
      if (!q) return [];
      return q.options[idx]?.tags ?? [];
    });
  }, [selections, quiz.questions]);

  const results = useMemo(() => deriveResults(collectedTags), [collectedTags]);

  if (done) {
    const primary = results[0];
    const primaryName = primary ? quiz.results[primary]?.name : "";
    const caseHref = primary
      ? `/${locale}/mi-caso?visa=${encodeURIComponent(primary)}&name=${encodeURIComponent(primaryName)}`
      : `/${locale}/mi-caso`;

    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8">
        <h2 className="text-2xl font-bold mb-4">{quiz.result}</h2>

        {results.length === 0 ? (
          <div>
            <p className="text-slate-700 mb-4">{quiz.noMatch}</p>
            <a
              href={whatsappLink(locale)}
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
              {quiz.contactLawyer}
            </a>
          </div>
        ) : (
          <ul className="space-y-3">
            {results.map((rid) => {
              const r = quiz.results[rid];
              if (!r) return null;
              return (
                <li
                  key={rid}
                  className="border border-slate-200 rounded-xl p-5 bg-slate-50"
                >
                  <h3 className="text-lg font-semibold text-brand-600 mb-1">
                    {r.name}
                  </h3>
                  <p className="text-slate-700 mb-2">{r.description}</p>
                  <Link
                    href={`/${locale}${r.href}`}
                    className="text-brand-600 font-semibold no-underline hover:underline"
                  >
                    {quiz.seeMore}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex flex-wrap gap-3 mt-6">
          {results.length > 0 && (
            <Link href={caseHref} className="btn-accent">
              {quiz.startProcess}
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setSelections({});
              setDone(false);
            }}
            className="btn-primary"
          >
            {quiz.restart}
          </button>
        </div>
      </div>
    );
  }

  const selectedIdx = selections[current.id];
  const isLast = step === total - 1;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8">
      <div className="mb-4 text-sm text-slate-500">
        {step + 1} / {total}
        <div className="mt-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-500 transition-all"
            style={{ width: `${((step + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="text-xl md:text-2xl font-bold mb-5">{current.q}</h2>

      <div className="space-y-2">
        {current.options.map((opt, i) => (
          <label
            key={i}
            className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition ${
              selectedIdx === i
                ? "border-brand-500 bg-brand-50"
                : "border-slate-200 hover:border-brand-300"
            }`}
          >
            <input
              type="radio"
              name={current.id}
              checked={selectedIdx === i}
              onChange={() =>
                setSelections((prev) => ({ ...prev, [current.id]: i }))
              }
              className="mt-1 accent-brand-500"
            />
            <span className="text-slate-800">{opt.label}</span>
          </label>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 disabled:opacity-40"
        >
          {quiz.back}
        </button>
        <button
          type="button"
          onClick={() => {
            if (selectedIdx === undefined) return;
            if (isLast) setDone(true);
            else setStep((s) => s + 1);
          }}
          disabled={selectedIdx === undefined}
          className="btn-primary disabled:opacity-50"
        >
          {isLast ? quiz.result : quiz.next}
        </button>
      </div>
    </div>
  );
}
