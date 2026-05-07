import type { VisaSection } from "@/lib/i18n";

export default function VisaSectionList({
  sections,
}: {
  sections: VisaSection[];
}) {
  return (
    <div>
      {sections.map((s) => (
        <article key={s.id} id={s.id} className="visa-card scroll-mt-24">
          <div className="flex flex-wrap gap-1 mb-2">
            {s.tags.map((t, i) => (
              <span
                key={i}
                className={`tag ${t.tone === "warn" ? "tag-warn" : ""} ${
                  t.tone === "ok" ? "tag-ok" : ""
                }`}
              >
                {t.label}
              </span>
            ))}
          </div>
          <h3 className="text-xl font-semibold text-brand-600 mt-0 mb-2">
            {s.name}
          </h3>
          <p className="text-slate-700 mb-3">{s.description}</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-700 text-sm">
            {s.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
