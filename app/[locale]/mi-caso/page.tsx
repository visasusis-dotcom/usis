import { Suspense } from "react";
import { getDict } from "@/lib/i18n";
import PageHeader from "@/components/PageHeader";
import MyCaseClient from "@/components/MyCaseClient";

export default function MyCasePage({
  params,
}: {
  params: { locale: string };
}) {
  const dict = getDict(params.locale);
  const page = dict.pages.case;

  return (
    <>
      <PageHeader
        locale={params.locale}
        breadcrumbHome={dict.common.breadcrumb}
        title={page.title}
        description={page.intro}
        current={dict.nav.case}
      />
      <div className="container-base py-10 max-w-3xl">
        <Suspense fallback={<p className="text-slate-500">Cargando…</p>}>
          <MyCaseClient dict={dict} locale={params.locale} />
        </Suspense>
      </div>
    </>
  );
}
