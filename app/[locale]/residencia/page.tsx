import { getDict } from "@/lib/i18n";
import PageHeader from "@/components/PageHeader";
import VisaSectionList from "@/components/VisaSectionList";
import TableOfContents from "@/components/TableOfContents";

export default function ResidencyPage({ params }: { params: { locale: string } }) {
  const dict = getDict(params.locale);
  const page = dict.pages.residence;
  const toc = page.sections.map((s) => ({ id: s.id, label: s.name }));

  return (
    <>
      <PageHeader
        locale={params.locale}
        breadcrumbHome={dict.common.breadcrumb}
        title={page.title}
        description={page.intro}
        current={dict.nav.residence}
      />
      <div className="container-base py-10 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10">
        <article>
          <VisaSectionList sections={page.sections} />
        </article>
        <TableOfContents title={dict.common.onThisPage} items={toc} />
      </div>
    </>
  );
}
