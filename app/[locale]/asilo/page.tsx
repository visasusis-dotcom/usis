import { getDict } from "@/lib/i18n";
import PageHeader from "@/components/PageHeader";

export default function AsylumPage({ params }: { params: { locale: string } }) {
  const dict = getDict(params.locale);
  const page = dict.pages.asylum;

  return (
    <>
      <PageHeader
        locale={params.locale}
        breadcrumbHome={dict.common.breadcrumb}
        title={page.title}
        description={page.intro}
        current={dict.nav.asylum}
      />
      <div className="container-base py-10 max-w-3xl">
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">{page.whoTitle}</h2>
          <p className="text-slate-700">{page.whoText}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">{page.howTitle}</h2>
          <ol className="list-decimal pl-5 space-y-2 text-slate-700">
            {page.howSteps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </section>

        <div className="callout callout-warn">
          ⚠️ {page.defWarn}
        </div>
      </div>
    </>
  );
}
