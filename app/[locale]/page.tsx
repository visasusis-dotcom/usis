import Link from "next/link";
import { getDict } from "@/lib/i18n";
import Hero from "@/components/Hero";
import TopicCard from "@/components/TopicCard";

export default function HomePage({ params }: { params: { locale: string } }) {
  const dict = getDict(params.locale);
  const L = `/${params.locale}`;

  const cards = [
    { href: `${L}/visas-trabajo`, image: "/visas-trabajo.jpg", ...dict.home.cards.work },
    { href: `${L}/visas-turismo-estudio`, image: "/turismo-estudio.jpg", ...dict.home.cards.study },
    { href: `${L}/residencia`, image: "/residencia.jpg", ...dict.home.cards.residence },
    { href: `${L}/ciudadania`, image: "/ciudadania.jpg", ...dict.home.cards.citizenship },
    { href: `${L}/asilo`, image: "/asilo.jpg", ...dict.home.cards.asylum },
    { href: `${L}/glosario`, image: "/glosario.jpg", ...dict.home.cards.glossary },
    { href: `${L}/faq`, image: "/faq.jpg", ...dict.home.cards.faq },
  ];

  const ctaParts = dict.home.ctaText.split(/(\{glossary\}|\{faq\})/);

  return (
    <>
      <Hero dict={dict} locale={params.locale} />

      <div className="container-base py-12">
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">{dict.home.exploreTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map((c) => (
              <TopicCard
                key={c.href}
                href={c.href}
                image={c.image}
                title={c.t}
                description={c.d}
              />
            ))}
          </div>
        </section>

        <section className="mb-14 grid grid-cols-1 lg:grid-cols-3 gap-8 bg-slate-50 border border-slate-200 rounded-2xl p-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-3">{dict.home.infoTitle}</h2>
            <p className="text-slate-700 mb-3">{dict.home.infoP1}</p>
            <p className="text-slate-700 mb-4">{dict.home.infoP2}</p>
            <Link href={`${L}/visas-trabajo`} className="btn-primary">
              {dict.home.infoCta}
            </Link>
          </div>
          <aside className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-base font-semibold mb-3">
              {dict.home.didYouKnow}
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              {dict.home.facts.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="mb-14 text-center bg-gradient-to-br from-brand-600 to-brand-500 text-white rounded-2xl p-10">
          <h2 className="text-white text-2xl font-bold mb-2">
            {dict.home.quizCardTitle}
          </h2>
          <p className="opacity-95 max-w-xl mx-auto mb-5">
            {dict.home.quizCardText}
          </p>
          <Link href={`${L}/cuestionario`} className="btn-accent">
            {dict.home.quizCardCta}
          </Link>
        </section>

        <section className="text-center bg-yellow-50 border border-yellow-300 rounded-2xl p-8">
          <h2 className="text-yellow-900 text-xl font-bold mb-2">
            {dict.home.ctaTitle}
          </h2>
          <p className="text-yellow-900">
            {ctaParts.map((part, i) => {
              if (part === "{glossary}") {
                return (
                  <Link key={i} href={`${L}/glosario`} className="font-semibold underline">
                    {dict.home.ctaLinkGlossary}
                  </Link>
                );
              }
              if (part === "{faq}") {
                return (
                  <Link key={i} href={`${L}/faq`} className="font-semibold underline">
                    {dict.home.ctaLinkFaq}
                  </Link>
                );
              }
              return <span key={i}>{part}</span>;
            })}
          </p>
        </section>
      </div>
    </>
  );
}
