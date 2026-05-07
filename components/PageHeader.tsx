import Link from "next/link";

export default function PageHeader({
  locale,
  breadcrumbHome,
  title,
  description,
  current,
}: {
  locale: string;
  breadcrumbHome: string;
  title: string;
  description?: string;
  current: string;
}) {
  return (
    <section className="bg-slate-50 border-b border-slate-200 py-10">
      <div className="container-base">
        <nav className="text-sm text-slate-500 mb-1" aria-label="breadcrumbs">
          <Link href={`/${locale}`} className="text-slate-500 hover:text-brand-600">
            {breadcrumbHome}
          </Link>
          <span className="mx-2">/</span>
          <span>{current}</span>
        </nav>
        <h1 className="text-3xl md:text-4xl font-bold text-brand-600 mb-2">
          {title}
        </h1>
        {description && (
          <p className="text-slate-700 max-w-3xl">{description}</p>
        )}
      </div>
    </section>
  );
}
