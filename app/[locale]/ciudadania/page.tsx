import { getDict } from "@/lib/i18n";
import PageHeader from "@/components/PageHeader";

export default function CitizenshipPage({ params }: { params: { locale: string } }) {
  const dict = getDict(params.locale);
  const page = dict.pages.citizenship;

  return (
    <>
      <PageHeader
        locale={params.locale}
        breadcrumbHome={dict.common.breadcrumb}
        title={page.title}
        description={page.intro}
        current={dict.nav.citizenship}
      />
      <div className="container-base py-10 max-w-3xl">
        <section id="naturalizacion" className="scroll-mt-24 mb-10">
          <h2 className="text-2xl font-bold mb-3">{page.reqTitle}</h2>
          <ul className="list-disc pl-5 space-y-2 text-slate-700">
            {page.requirements.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </section>

        <section id="examen" className="scroll-mt-24 mb-10">
          <h2 className="text-2xl font-bold mb-3">{page.examTitle}</h2>
          <p className="text-slate-700 mb-3">{page.examText}</p>
          <div className="callout">
            100 → 10 → 6 ✅
          </div>
        </section>

        <section id="proceso" className="scroll-mt-24">
          <h2 className="text-2xl font-bold mb-3">{page.processTitle}</h2>
          <ol className="list-decimal pl-5 space-y-2 text-slate-700">
            {page.processSteps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
