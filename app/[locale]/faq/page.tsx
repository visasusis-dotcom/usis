import { getDict } from "@/lib/i18n";
import PageHeader from "@/components/PageHeader";

export default function FAQPage({ params }: { params: { locale: string } }) {
  const dict = getDict(params.locale);
  const page = dict.pages.faq;

  return (
    <>
      <PageHeader
        locale={params.locale}
        breadcrumbHome={dict.common.breadcrumb}
        title={page.title}
        description={page.intro}
        current={dict.nav.faq}
      />
      <div className="container-base py-10 max-w-3xl">
        {page.items.map((item, i) => (
          <details
            key={i}
            className="group border border-slate-200 rounded-xl mb-3 overflow-hidden bg-white"
          >
            <summary className="cursor-pointer list-none px-5 py-4 flex justify-between items-center font-semibold text-brand-600 group-open:bg-slate-50">
              <span>{item.q}</span>
              <span className="text-2xl text-brand-500 select-none transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="px-5 pb-5 text-slate-700">{item.a}</div>
          </details>
        ))}
      </div>
    </>
  );
}
