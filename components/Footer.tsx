import Link from "next/link";
import type { Dict } from "@/lib/i18n";

export default function Footer({ dict, locale }: { dict: Dict; locale: string }) {
  return (
    <footer className="bg-[#0a2540] text-slate-200 mt-16">
      <div className="container-base py-10">
        <div className="mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt={dict.meta.siteName}
            className="h-14 w-auto"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          <div>
            <h4 className="text-white font-semibold text-base mb-3">
              {dict.footer.topicsTitle}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link className="text-slate-200 hover:text-white no-underline hover:underline" href={`/${locale}/visas-trabajo`}>
                  {dict.nav.work}
                </Link>
              </li>
              <li>
                <Link className="text-slate-200 hover:text-white no-underline hover:underline" href={`/${locale}/visas-turismo-estudio`}>
                  {dict.nav.study}
                </Link>
              </li>
              <li>
                <Link className="text-slate-200 hover:text-white no-underline hover:underline" href={`/${locale}/residencia`}>
                  {dict.nav.residence}
                </Link>
              </li>
              <li>
                <Link className="text-slate-200 hover:text-white no-underline hover:underline" href={`/${locale}/ciudadania`}>
                  {dict.nav.citizenship}
                </Link>
              </li>
              <li>
                <Link className="text-slate-200 hover:text-white no-underline hover:underline" href={`/${locale}/asilo`}>
                  {dict.nav.asylum}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-base mb-3">
              {dict.footer.resourcesTitle}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link className="text-slate-200 hover:text-white no-underline hover:underline" href={`/${locale}/glosario`}>
                  {dict.nav.glossary}
                </Link>
              </li>
              <li>
                <Link className="text-slate-200 hover:text-white no-underline hover:underline" href={`/${locale}/faq`}>
                  {dict.nav.faq}
                </Link>
              </li>
              <li>
                <Link className="text-slate-200 hover:text-white no-underline hover:underline" href={`/${locale}/cuestionario`}>
                  {dict.nav.quiz}
                </Link>
              </li>
              <li>
                <Link className="text-slate-200 hover:text-white no-underline hover:underline" href={`/${locale}/verificar`}>
                  Verificar estado
                </Link>
              </li>
              <li>
                <a className="text-slate-200 hover:text-white no-underline hover:underline" href="https://www.uscis.gov/es" target="_blank" rel="noopener noreferrer">
                  USCIS ↗
                </a>
              </li>
              <li>
                <a className="text-slate-200 hover:text-white no-underline hover:underline" href="https://travel.state.gov" target="_blank" rel="noopener noreferrer">
                  State Department ↗
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}
