import "../globals.css";
import { notFound } from "next/navigation";
import { getDict, isLocale, locales } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return locales.map((l) => ({ locale: l }));
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const dict = getDict(params.locale);

  return (
    <html lang={params.locale}>
      <body>
        <Header dict={dict} locale={params.locale} />
        <main className="min-h-[60vh]">{children}</main>
        <Footer dict={dict} locale={params.locale} />
      </body>
    </html>
  );
}
