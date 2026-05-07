export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export type Dict = {
  meta: {
    siteName: string;
    tagline: string;
  };
  disclaimer: string;
  disclaimerLink: string;
  nav: {
    home: string;
    work: string;
    study: string;
    residence: string;
    citizenship: string;
    asylum: string;
    glossary: string;
    faq: string;
    quiz: string;
    case: string;
  };
  hero: {
    title: string;
    lead: string;
    searchPlaceholder: string;
    searchBtn: string;
    popular: string;
    notFound: string;
  };
  home: {
    exploreTitle: string;
    cards: {
      work: { t: string; d: string };
      study: { t: string; d: string };
      residence: { t: string; d: string };
      citizenship: { t: string; d: string };
      asylum: { t: string; d: string };
      glossary: { t: string; d: string };
      faq: { t: string; d: string };
    };
    infoTitle: string;
    infoP1: string;
    infoP2: string;
    infoCta: string;
    didYouKnow: string;
    facts: string[];
    ctaTitle: string;
    ctaText: string;
    ctaLinkGlossary: string;
    ctaLinkFaq: string;
    quizCardTitle: string;
    quizCardText: string;
    quizCardCta: string;
  };
  footer: {
    aboutTitle: string;
    aboutText: string;
    topicsTitle: string;
    resourcesTitle: string;
    legalTitle: string;
    legalText: string;
    bottom: string;
  };
  common: {
    breadcrumb: string;
    onThisPage: string;
    readMore: string;
    backHome: string;
    duration: string;
    cost: string;
    purpose: string;
    leadsToGc: string;
    yes: string;
    no: string;
    sometimes: string;
  };
  pages: {
    work: { title: string; intro: string; sections: VisaSection[] };
    study: { title: string; intro: string; sections: VisaSection[] };
    residence: { title: string; intro: string; sections: VisaSection[] };
    citizenship: {
      title: string; intro: string;
      reqTitle: string; requirements: string[];
      examTitle: string; examText: string;
      processTitle: string; processSteps: string[];
    };
    asylum: {
      title: string; intro: string;
      whoTitle: string; whoText: string;
      howTitle: string; howSteps: string[];
      defWarn: string;
    };
    glossary: { title: string; intro: string; terms: { k: string; v: string }[] };
    faq: { title: string; intro: string; items: { q: string; a: string }[] };
    case: {
      title: string;
      intro: string;
      labels: {
        name: string;
        id: string;
        country: string;
        caseName: string;
        status: string;
        active: string;
        progress: string;
      };
      stages: string[];
    };
    quiz: {
      title: string;
      intro: string;
      start: string;
      next: string;
      back: string;
      restart: string;
      result: string;
      seeMore: string;
      startProcess: string;
      processStarted: string;
      questions: QuizQuestion[];
      results: Record<string, { name: string; description: string; href: string }>;
      noMatch: string;
      contactLawyer: string;
    };
  };
};

export type VisaSection = {
  id: string;
  name: string;
  tags: { label: string; tone?: "warn" | "ok" | "info" }[];
  description: string;
  bullets: string[];
};

export type QuizQuestion = {
  id: string;
  q: string;
  options: { label: string; tags: string[] }[];
};

import { es } from "./dict.es";
import { en } from "./dict.en";

export const dictionaries: Record<Locale, Dict> = { es, en };

export function getDict(locale: string): Dict {
  return dictionaries[(locales as readonly string[]).includes(locale) ? (locale as Locale) : defaultLocale];
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
