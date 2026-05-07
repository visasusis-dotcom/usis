import type { Dict } from "./i18n";

export const en: Dict = {
  meta: {
    siteName: "Educational Guide",
    tagline: "US Immigration",
  },
  disclaimer:
    "Notice: This is an independent educational site. It is not an official US government website. For official applications, visit",
  disclaimerLink: "uscis.gov",
  nav: {
    home: "Home",
    work: "Work visas",
    study: "Tourism & study",
    residence: "Residency",
    citizenship: "Citizenship",
    asylum: "Asylum",
    glossary: "Glossary",
    faq: "FAQ",
    quiz: "Quiz",
    case: "My case",
  },
  hero: {
    title: "Learn about immigrating to the United States",
    lead:
      "Clear, educational information in English about visas, permanent residency, citizenship and asylum processes.",
    searchPlaceholder: "Search: H1B visa, green card, naturalization…",
    searchBtn: "Search",
    popular: "Popular topics:",
    notFound:
      "No direct result found. Try: H1B, F1, Green Card, naturalization, asylum.",
  },
  home: {
    exploreTitle: "Explore by topic",
    cards: {
      work: {
        t: "Work visas",
        d: "H-1B, L-1, O-1, TN and other categories to work legally in the US.",
      },
      study: {
        t: "Tourism & study",
        d: "B-1/B-2, F-1, M-1 and J-1 visas to visit or study in the country.",
      },
      residence: {
        t: "Permanent residency",
        d: "How to obtain a Green Card by family, employment, lottery or investment.",
      },
      citizenship: {
        t: "Citizenship",
        d: "Requirements, civics test and naturalization process (Form N-400).",
      },
      asylum: {
        t: "Asylum & refuge",
        d: "Humanitarian protection for people persecuted in their home country.",
      },
      glossary: {
        t: "Glossary",
        d: "Key terms: USCIS, EAD, AOS, NVC, RFE, priority date, and more.",
      },
      faq: {
        t: "Frequently asked questions",
        d: "Answers to the most common doubts about immigration paperwork.",
      },
    },
    infoTitle: "What is a non-immigrant visa?",
    infoP1:
      "A non-immigrant visa allows temporary entry to the US for a specific purpose: work, study, tourism or exchange. It does not grant permanent residency.",
    infoP2:
      "Unlike immigrant visas, they must be renewed and have strict conditions on what the holder can do while in the country.",
    infoCta: "See visa categories →",
    didYouKnow: "Did you know…",
    facts: [
      "There are over 20 categories of non-immigrant visas.",
      "Form I-94 records your entry and exit from the country.",
      "Green Cards must be renewed every 10 years.",
      "To naturalize you typically need 5 years of residency.",
    ],
    ctaTitle: "Don't know where to start?",
    ctaText: "Start with our {glossary} or browse the {faq}.",
    ctaLinkGlossary: "glossary",
    ctaLinkFaq: "frequently asked questions",
    quizCardTitle: "Which visa is right for me?",
    quizCardText:
      "Answer a few questions and we'll point you to categories that may apply to your situation.",
    quizCardCta: "Start the quiz →",
  },
  footer: {
    aboutTitle: "Educational Guide",
    aboutText:
      "Independent educational resource on US immigration. Information in plain language.",
    topicsTitle: "Topics",
    resourcesTitle: "Resources",
    legalTitle: "Legal notice",
    legalText:
      "This site is for educational purposes only. It does not constitute legal advice. Consult an accredited immigration attorney for specific cases.",
    bottom: "Independent site with no government affiliation",
  },
  common: {
    breadcrumb: "Home",
    onThisPage: "On this page",
    readMore: "Read more",
    backHome: "← Back to home",
    duration: "Duration",
    cost: "Cost",
    purpose: "Purpose",
    leadsToGc: "Leads to Green Card?",
    yes: "Yes",
    no: "Not directly",
    sometimes: "Possible",
  },
  pages: {
    work: {
      title: "Work visas",
      intro:
        "Work visas allow foreign nationals to work legally in the US. Most require a sponsoring employer and are temporary.",
      sections: [
        {
          id: "h1b",
          name: "H-1B — Specialty occupation workers",
          tags: [
            { label: "Non-immigrant" },
            { label: "Employer-sponsored", tone: "info" },
            { label: "Annual cap", tone: "warn" },
          ],
          description:
            "For professionals with a bachelor's degree in specialty occupations (IT, engineering, finance, healthcare, etc.).",
          bullets: [
            "Initial duration: 3 years, extendable up to 6 years (longer in some cases).",
            "Annual lottery with a cap of 65,000 + 20,000 (US master's degree holders).",
            "Allows dual intent: holders can apply for a Green Card.",
            "Employer files Form I-129 with USCIS.",
          ],
        },
        {
          id: "l1",
          name: "L-1 — Intra-company transferee",
          tags: [
            { label: "Non-immigrant" },
            { label: "No lottery", tone: "ok" },
          ],
          description:
            "For employees of multinational companies transferred to a US office, branch or parent company.",
          bullets: [
            "L-1A: managers and executives (up to 7 years).",
            "L-1B: employees with specialized knowledge (up to 5 years).",
            "Requires having worked 1 of the last 3 years for the company outside the US.",
            "Can lead to EB-1C Green Card for managers/executives.",
          ],
        },
        {
          id: "o1",
          name: "O-1 — Extraordinary ability",
          tags: [
            { label: "Non-immigrant" },
            { label: "No cap", tone: "ok" },
          ],
          description:
            "For individuals with extraordinary ability in sciences, arts, education, business, athletics or entertainment.",
          bullets: [
            "Requires evidence of sustained national or international acclaim.",
            "Initial duration: up to 3 years, with annual extensions.",
            "No annual numerical cap.",
            "Subcategories: O-1A (sciences, business, etc.) and O-1B (arts and entertainment).",
          ],
        },
        {
          id: "tn",
          name: "TN — Mexican and Canadian professionals (USMCA)",
          tags: [
            { label: "Non-immigrant" },
            { label: "MX/CA only", tone: "info" },
          ],
          description:
            "Special category under USMCA for certain Mexican and Canadian professionals.",
          bullets: [
            "Duration: up to 3 years, indefinitely renewable as long as the offer continues.",
            "Closed list of occupations (engineers, accountants, scientists, lawyers, etc.).",
            "Requires a job offer from a US employer.",
            "Does not allow direct dual intent.",
          ],
        },
        {
          id: "h2a-h2b",
          name: "H-2A / H-2B — Temporary workers",
          tags: [
            { label: "Non-immigrant" },
            { label: "Seasonal", tone: "info" },
          ],
          description:
            "H-2A for seasonal agricultural work; H-2B for temporary non-agricultural jobs (tourism, construction, etc.).",
          bullets: [
            "Limited to nationals of designated countries.",
            "Employer must show shortage of US workers.",
            "H-2B has an annual cap of 66,000.",
          ],
        },
      ],
    },
    study: {
      title: "Tourism and study visas",
      intro:
        "These visas are for temporary visits with specific purposes such as tourism, short business, studies or exchange programs.",
      sections: [
        {
          id: "b",
          name: "B-1 / B-2 — Tourism and business",
          tags: [{ label: "Non-immigrant" }, { label: "Temporary visit" }],
          description:
            "B-1 for business visits (meetings, conferences). B-2 for tourism, family visits or medical treatment.",
          bullets: [
            "Usually granted for up to 6 months per entry.",
            "Does not allow full-time work or study.",
            "Many countries don't need a B visa and use ESTA under the Visa Waiver Program.",
          ],
        },
        {
          id: "f1",
          name: "F-1 — Academic student",
          tags: [{ label: "Non-immigrant" }, { label: "Study" }],
          description:
            "To study at universities, colleges, secondary schools or accredited English programs.",
          bullets: [
            "Requires admission to a SEVP-approved school and a Form I-20.",
            "Allows limited on-campus work and CPT/OPT programs.",
            "OPT allows up to 12 months of work after graduation (36 if STEM).",
          ],
        },
        {
          id: "m1",
          name: "M-1 — Vocational student",
          tags: [{ label: "Non-immigrant" }, { label: "Vocational" }],
          description: "For non-academic technical or vocational training programs.",
          bullets: [
            "Does not allow work during studies (except practical training at the end).",
            "Duration limited to the program plus 30 days.",
          ],
        },
        {
          id: "j1",
          name: "J-1 — Exchange visitor",
          tags: [{ label: "Non-immigrant" }, { label: "Exchange" }],
          description:
            "For exchange programs: au pair, internships, researchers, visiting physicians, teachers, secondary students, etc.",
          bullets: [
            "Sponsored by a State Department-designated program.",
            "Some holders are subject to the 2-year home residency rule.",
            "Many subcategories with their own rules.",
          ],
        },
      ],
    },
    residence: {
      title: "Permanent residency (Green Card)",
      intro:
        "Lawful Permanent Residency (LPR) or Green Card allows you to live and work indefinitely in the US. It can be obtained through family, employment, lottery, investment or humanitarian protection.",
      sections: [
        {
          id: "familia",
          name: "Family-based",
          tags: [{ label: "Immigrant" }, { label: "Family sponsor" }],
          description:
            "Immediate relatives of citizens (spouses, children, parents) and preference categories for relatives of residents.",
          bullets: [
            "Immediate relatives of citizens: no annual numerical limit.",
            "Preference categories (F1, F2, F3, F4): subject to limits and waiting times.",
            "Process via Form I-130 (Petition for Alien Relative).",
          ],
        },
        {
          id: "empleo",
          name: "Employment-based (EB-1 to EB-5)",
          tags: [{ label: "Immigrant" }, { label: "Employer sponsored" }],
          description:
            "Five preference categories based on employment, from extraordinary ability to investment.",
          bullets: [
            "EB-1: extraordinary ability, professors, multinational executives.",
            "EB-2: advanced degree professionals or exceptional ability (includes NIW).",
            "EB-3: skilled professionals and workers.",
            "EB-4: special immigrants (religious, certain youth, etc.).",
            "EB-5: capital investment with job creation.",
          ],
        },
        {
          id: "dv",
          name: "Diversity Visa lottery (DV)",
          tags: [{ label: "Immigrant" }, { label: "Random selection", tone: "warn" }],
          description:
            "The Diversity Visa Program awards 50,000 visas annually to people from countries with low immigration to the US.",
          bullets: [
            "Free annual registration at dvprogram.state.gov.",
            "Requires high school education or qualifying work experience.",
            "Random selection; being selected does not guarantee the visa.",
          ],
        },
        {
          id: "green-card",
          name: "Adjustment of Status (AOS) and consular processing",
          tags: [{ label: "Immigrant" }],
          description:
            "The two paths to obtain the Green Card once the petition is approved.",
          bullets: [
            "AOS: Form I-485, filed inside the US.",
            "Consular processing: interview at the embassy/consulate of the home country.",
            "Green Cards must be renewed every 10 years (Form I-90).",
            "A resident may lose status due to long absences or certain crimes.",
          ],
        },
      ],
    },
    citizenship: {
      title: "Citizenship and naturalization",
      intro:
        "Naturalization is the process by which a permanent resident becomes a US citizen. It grants the right to vote, a US passport and full consular protection.",
      reqTitle: "General requirements (N-400)",
      requirements: [
        "Be at least 18 years old.",
        "Be a permanent resident for at least 5 years (3 if married to a US citizen).",
        "Continuous physical presence of at least 30 months within those 5 years.",
        "Good moral character.",
        "Be able to read, write and speak basic English.",
        "Pass the civics education test.",
        "Take the Oath of Allegiance to the US Constitution.",
      ],
      examTitle: "Civics education test",
      examText:
        "The exam includes 10 questions from an official bank of 100. You must answer at least 6 correctly. Reading, writing and speaking English are also evaluated. Exemptions exist for older adults and medical cases.",
      processTitle: "Process steps",
      processSteps: [
        "Verify eligibility and gather documentation.",
        "File Form N-400 with the corresponding fee.",
        "Attend the biometrics appointment.",
        "Take the interview and tests with a USCIS officer.",
        "Receive decision: approved, continued or denied.",
        "Attend the swearing-in ceremony and receive the Naturalization Certificate.",
      ],
    },
    asylum: {
      title: "Asylum and refuge",
      intro:
        "Asylum is humanitarian protection for people in the US who have suffered persecution (or have a well-founded fear of suffering it) due to race, religion, nationality, political opinion or membership in a particular social group.",
      whoTitle: "Who can apply for asylum?",
      whoText:
        "Any person physically present in the US, regardless of how they entered, can apply for asylum. The application generally must be filed within the first year of arrival, with some exceptions.",
      howTitle: "How is it requested?",
      howSteps: [
        "File Form I-589 (Application for Asylum and Withholding of Removal).",
        "Attend the biometrics appointment.",
        "Attend the asylum interview (affirmative case) or hearing before a judge (defensive case).",
        "Receive decision: approval, referral to immigration court, or denial.",
        "After one year of approved asylum, you can apply for permanent residency.",
      ],
      defWarn:
        "Asylum laws and policies change frequently. This page is educational only: for real cases consult an immigration attorney or an accredited organization.",
    },
    glossary: {
      title: "Immigration glossary",
      intro: "Terms and acronyms that frequently appear in immigration paperwork.",
      terms: [
        { k: "USCIS", v: "United States Citizenship and Immigration Services. Federal agency that administers immigration benefits." },
        { k: "DOS / NVC", v: "Department of State / National Visa Center. Processes visas at consulates and embassies." },
        { k: "I-94", v: "Entry/exit record indicating immigration status and authorized exit date." },
        { k: "I-130", v: "Petition for Alien Relative, first step to immigrate by family." },
        { k: "I-140", v: "Immigrant Worker Petition, first step to immigrate by employment." },
        { k: "I-485", v: "Application to Register Permanent Residence or Adjust Status within the US." },
        { k: "I-589", v: "Application for Asylum and Withholding of Removal." },
        { k: "I-765", v: "Application for Employment Authorization (EAD)." },
        { k: "EAD", v: "Employment Authorization Document. Work permit." },
        { k: "AOS", v: "Adjustment of Status. Change to permanent resident without leaving the US." },
        { k: "RFE", v: "Request for Evidence. USCIS request for additional evidence." },
        { k: "NOID", v: "Notice of Intent to Deny. Allows you to respond before the final decision." },
        { k: "Priority Date", v: "Your place in line for visas with caps." },
        { k: "Visa Bulletin", v: "Monthly DOS bulletin showing which priority dates are available." },
        { k: "Public Charge", v: "Analysis of whether an applicant relies excessively on public benefits." },
        { k: "Parole", v: "Temporary authorization to enter the US for humanitarian or public interest reasons." },
        { k: "TPS", v: "Temporary Protected Status for nationals of countries in crisis." },
        { k: "DACA", v: "Deferred Action for Childhood Arrivals." },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      intro:
        "Answers to common doubts about immigration paperwork, written for educational purposes.",
      items: [
        { q: "Can I work with a tourist visa?", a: "No. The B-1/B-2 visa does not authorize employment in the US. To work you need a work visa or authorization (EAD)." },
        { q: "How long does the Green Card process take?", a: "It depends on the category and country of origin. Immediate relatives of citizens can get it in 12-24 months, while some employment or family categories may take 5-15 years." },
        { q: "Can I apply for naturalization if I owe taxes?", a: "Normal civil debts don't disqualify, but tax non-compliance can affect the good moral character requirement. It's advisable to be current with the IRS before applying." },
        { q: "Do I lose my Green Card if I live abroad?", a: "Absences over 6 months presume abandonment of residency; over 1 year break it, unless you have a re-entry permit (Form I-131)." },
        { q: "Can my US-citizen spouse petition me while I'm abroad?", a: "Yes, through consular processing: I-130 + NVC processing + interview at the consulate of your country." },
        { q: "What's the difference between asylum and refugee status?", a: "It's the same protection, but refugee status is requested outside the US, and asylum is requested while already on US soil." },
        { q: "Can I study with a work visa?", a: "Yes, generally a person in non-immigrant status can study part-time as long as they maintain their main authorized activity." },
        { q: "What do I do if my visa was denied?", a: "Ask the office for the reasons in writing, evaluate if you can fix the problem and consider consulting an immigration attorney." },
      ],
    },
    case: {
      title: "My case",
      intro: "Overview of an immigration case status. This page is an educational example with fictional data.",
      labels: {
        name: "Name",
        id: "ID number",
        country: "Country of origin",
        caseName: "Case name",
        status: "Status",
        active: "Active case",
        progress: "Process progress",
      },
      stages: [
        "Received",
        "Biometrics",
        "Review",
        "Interview",
        "Decision",
      ],
    },
    quiz: {
      title: "Which visa is right for me?",
      intro:
        "This quiz is only orientational. It suggests visa categories that might fit your situation. It does not replace legal advice.",
      start: "Start",
      next: "Next",
      back: "Back",
      restart: "Start over",
      result: "Your orientational result",
      seeMore: "See details →",
      startProcess: "Start process →",
      processStarted: "Case created from the quiz.",
      noMatch:
        "We couldn't find a clear match with your answers. We recommend reviewing the rest of the site or consulting an attorney.",
      contactLawyer: "Contact a lawyer on WhatsApp",
      questions: [
        {
          id: "q1",
          q: "What is the main purpose of your trip to the US?",
          options: [
            { label: "Work", tags: ["work"] },
            { label: "Study", tags: ["study"] },
            { label: "Visit as tourist or for short business", tags: ["tourism"] },
            { label: "Live permanently", tags: ["residence"] },
            { label: "Seek protection from persecution", tags: ["asylum"] },
          ],
        },
        {
          id: "q2",
          q: "Do you have a job offer or sponsoring company?",
          options: [
            { label: "Yes, a US company offers me employment", tags: ["employer"] },
            { label: "I'm being transferred from a multinational", tags: ["multinational"] },
            { label: "I have exceptional achievements in my field", tags: ["extraordinary"] },
            { label: "Not applicable / not seeking work", tags: ["no-employer"] },
          ],
        },
        {
          id: "q3",
          q: "Do you have citizen or resident relatives in the US?",
          options: [
            { label: "Yes, US-citizen spouse, children or parents", tags: ["family-immediate"] },
            { label: "Yes, permanent-resident relatives", tags: ["family-pref"] },
            { label: "No / not applicable", tags: ["no-family"] },
          ],
        },
        {
          id: "q4",
          q: "What level of studies or program do you want to pursue?",
          options: [
            { label: "University / graduate / academic English", tags: ["academic"] },
            { label: "Vocational / technical", tags: ["vocational"] },
            { label: "Exchange program (au pair, internship, research)", tags: ["exchange"] },
            { label: "Not applicable", tags: ["no-study"] },
          ],
        },
      ],
      results: {
        h1b: { name: "H-1B (specialty worker)", description: "If you have an employer offer and a bachelor's degree, this is the most common category for professional work.", href: "/visas-trabajo#h1b" },
        l1: { name: "L-1 (intra-company transfer)", description: "If you're being transferred from a multinational where you've worked at least one year.", href: "/visas-trabajo#l1" },
        o1: { name: "O-1 (extraordinary ability)", description: "If you have sustained recognition in science, art, business, sports or entertainment.", href: "/visas-trabajo#o1" },
        f1: { name: "F-1 (academic student)", description: "If you were admitted to a SEVP-approved university or academic program.", href: "/visas-turismo-estudio#f1" },
        m1: { name: "M-1 (vocational student)", description: "If you're going to a non-academic technical training program.", href: "/visas-turismo-estudio#m1" },
        j1: { name: "J-1 (exchange)", description: "If you participate in a designated cultural, professional or academic exchange program.", href: "/visas-turismo-estudio#j1" },
        b: { name: "B-1/B-2 (tourism and business)", description: "For temporary visits for tourism, family, medical treatment or short business meetings.", href: "/visas-turismo-estudio#b" },
        gcFamily: { name: "Family-based Green Card", description: "If your US-citizen spouse, parent or child can sponsor you (Form I-130).", href: "/residencia#familia" },
        gcEmployment: { name: "Employment-based Green Card (EB)", description: "If an employer sponsors your permanent residency.", href: "/residencia#empleo" },
        asylum: { name: "Asylum (I-589)", description: "If you have a well-founded fear of persecution on protected grounds and are in the US.", href: "/asilo" },
      },
    },
  },
};
