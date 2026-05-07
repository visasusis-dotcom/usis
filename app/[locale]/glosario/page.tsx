import { getDict } from "@/lib/i18n";
import PageHeader from "@/components/PageHeader";

export default function GlossaryPage({ params }: { params: { locale: string } }) {
  const dict = getDict(params.locale);
  const page = dict.pages.glossary;

  return (
    <>
      <PageHeader
        locale={params.locale}
        breadcrumbHome={dict.common.breadcrumb}
        title={page.title}
        description={page.intro}
        current={dict.nav.glossary}
      />
      <div className="container-base py-10 max-w-4xl">
        <dl className="divide-y divide-slate-200">
          {page.terms.map((t) => (
            <div key={t.k} className="py-4 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2">
              <dt className="font-semibold text-brand-600">{t.k}</dt>
              <dd className="text-slate-700 m-0">{t.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
