import { getDict } from "@/lib/i18n";
import PageHeader from "@/components/PageHeader";
import Quiz from "@/components/Quiz";

export default function QuizPage({ params }: { params: { locale: string } }) {
  const dict = getDict(params.locale);
  const page = dict.pages.quiz;

  return (
    <>
      <PageHeader
        locale={params.locale}
        breadcrumbHome={dict.common.breadcrumb}
        title={page.title}
        description={page.intro}
        current={dict.nav.quiz}
      />
      <div className="container-base py-10 max-w-3xl">
        <Quiz dict={dict} locale={params.locale} />
      </div>
    </>
  );
}
