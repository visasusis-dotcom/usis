import type { Dict } from "./i18n";

export const es: Dict = {
  meta: {
    siteName: "Guía Educativa",
    tagline: "Inmigración USA",
  },
  disclaimer:
    "Aviso: Este es un sitio educativo independiente. No es un sitio oficial del gobierno de EE.UU. Para trámites oficiales visite",
  disclaimerLink: "uscis.gov",
  nav: {
    home: "Inicio",
    work: "Visas de trabajo",
    study: "Turismo y estudio",
    residence: "Residencia",
    citizenship: "Ciudadanía",
    asylum: "Asilo",
    glossary: "Glosario",
    faq: "Preguntas",
    quiz: "Cuestionario",
    case: "Mi caso",
  },
  hero: {
    title: "Aprende sobre inmigración a Estados Unidos",
    lead:
      "Información educativa, clara y en español sobre visas, residencia permanente, ciudadanía y procesos de asilo.",
    searchPlaceholder: "Buscar: visa H1B, green card, naturalización…",
    searchBtn: "Buscar",
    popular: "Temas populares:",
    notFound:
      "No se encontró un resultado directo. Prueba con: H1B, F1, Green Card, naturalización, asilo.",
  },
  home: {
    exploreTitle: "Explora por tema",
    cards: {
      work: {
        t: "Visas de trabajo",
        d: "H-1B, L-1, O-1, TN y otras categorías para trabajar legalmente en EE.UU.",
      },
      study: {
        t: "Turismo y estudio",
        d: "Visas B-1/B-2, F-1, M-1 y J-1 para visitar o estudiar en el país.",
      },
      residence: {
        t: "Residencia permanente",
        d: "Cómo obtener la Green Card por familia, empleo, lotería o inversión.",
      },
      citizenship: {
        t: "Ciudadanía",
        d: "Requisitos, examen cívico y proceso de naturalización (Formulario N-400).",
      },
      asylum: {
        t: "Asilo y refugio",
        d: "Protección humanitaria para personas perseguidas en su país de origen.",
      },
      glossary: {
        t: "Glosario",
        d: "Términos clave: USCIS, EAD, AOS, NVC, RFE, prioridad, y más.",
      },
      faq: {
        t: "Preguntas frecuentes",
        d: "Respuestas a las dudas más comunes sobre trámites migratorios.",
      },
    },
    infoTitle: "¿Qué es una visa de no inmigrante?",
    infoP1:
      "Una visa de no inmigrante permite la entrada temporal a EE.UU. con un propósito específico: trabajo, estudio, turismo o intercambio. No otorga residencia permanente.",
    infoP2:
      "A diferencia de las visas de inmigrante, deben renovarse y tienen condiciones estrictas sobre lo que el titular puede hacer mientras esté en el país.",
    infoCta: "Ver categorías de visas →",
    didYouKnow: "Sabías que…",
    facts: [
      "Existen más de 20 categorías de visas de no inmigrante.",
      "El Formulario I-94 registra tu entrada y salida del país.",
      "La Green Card debe renovarse cada 10 años.",
      "Para naturalizarte, normalmente necesitas 5 años de residencia.",
    ],
    ctaTitle: "¿No sabes por dónde empezar?",
    ctaText: "Empieza por nuestro {glossary} o explora las {faq}.",
    ctaLinkGlossary: "glosario",
    ctaLinkFaq: "preguntas frecuentes",
    quizCardTitle: "¿Qué visa me corresponde?",
    quizCardText:
      "Responde unas preguntas y te orientamos sobre las categorías que podrían aplicar a tu caso.",
    quizCardCta: "Empezar el cuestionario →",
  },
  footer: {
    aboutTitle: "Guía Educativa",
    aboutText:
      "Recurso educativo independiente sobre inmigración a Estados Unidos. Información en lenguaje claro.",
    topicsTitle: "Temas",
    resourcesTitle: "Recursos",
    legalTitle: "Aviso legal",
    legalText:
      "Este sitio tiene fines exclusivamente educativos. No constituye asesoría legal. Consulta a un abogado de inmigración acreditado para casos específicos.",
    bottom: "Sitio independiente sin afiliación gubernamental",
  },
  common: {
    breadcrumb: "Inicio",
    onThisPage: "En esta página",
    readMore: "Leer más",
    backHome: "← Volver al inicio",
    duration: "Duración",
    cost: "Costo",
    purpose: "Propósito",
    leadsToGc: "¿Lleva a Green Card?",
    yes: "Sí",
    no: "No directamente",
    sometimes: "Posible",
  },
  pages: {
    work: {
      title: "Visas de trabajo",
      intro:
        "Las visas de trabajo permiten a extranjeros laborar legalmente en EE.UU. La mayoría requieren un empleador patrocinador y son temporales.",
      sections: [
        {
          id: "h1b",
          name: "H-1B — Trabajadores en ocupaciones especializadas",
          tags: [
            { label: "No inmigrante" },
            { label: "Empleador patrocina", tone: "info" },
            { label: "Cupo anual limitado", tone: "warn" },
          ],
          description:
            "Para profesionales con título universitario en ocupaciones especializadas (TI, ingeniería, finanzas, salud, etc.).",
          bullets: [
            "Duración inicial: 3 años, prorrogable hasta 6 años (más en algunos casos).",
            "Sujeta a lotería anual con un cupo de 65,000 + 20,000 (titulados de maestría EE.UU.).",
            "Permite intención dual: el titular puede solicitar Green Card.",
            "El empleador presenta la Petición Form I-129 ante USCIS.",
          ],
        },
        {
          id: "l1",
          name: "L-1 — Transferencia intra-empresa",
          tags: [
            { label: "No inmigrante" },
            { label: "Sin lotería", tone: "ok" },
          ],
          description:
            "Para empleados de empresas multinacionales transferidos a una oficina, filial o matriz en EE.UU.",
          bullets: [
            "L-1A: gerentes y ejecutivos (hasta 7 años).",
            "L-1B: empleados con conocimientos especializados (hasta 5 años).",
            "Requiere haber trabajado 1 de los últimos 3 años en la empresa fuera de EE.UU.",
            "Puede llevar a Green Card EB-1C para gerentes/ejecutivos.",
          ],
        },
        {
          id: "o1",
          name: "O-1 — Habilidad extraordinaria",
          tags: [
            { label: "No inmigrante" },
            { label: "Sin cupo", tone: "ok" },
          ],
          description:
            "Para personas con habilidades extraordinarias en ciencias, artes, educación, negocios, atletismo o entretenimiento.",
          bullets: [
            "Requiere evidencia de reconocimiento nacional o internacional sostenido.",
            "Duración inicial: hasta 3 años, con prórrogas anuales.",
            "No tiene cupo numérico anual.",
            "Subcategorías: O-1A (ciencias, negocios, etc.) y O-1B (artes y entretenimiento).",
          ],
        },
        {
          id: "tn",
          name: "TN — Profesionales de México y Canadá (T-MEC/USMCA)",
          tags: [
            { label: "No inmigrante" },
            { label: "Solo MX/CA", tone: "info" },
          ],
          description:
            "Categoría especial bajo el T-MEC para ciertos profesionales mexicanos y canadienses.",
          bullets: [
            "Duración: hasta 3 años, renovable indefinidamente mientras se mantenga la oferta.",
            "Lista cerrada de ocupaciones (ingenieros, contadores, científicos, abogados, etc.).",
            "Requiere oferta de empleo de un empleador en EE.UU.",
            "No permite intención dual de forma directa.",
          ],
        },
        {
          id: "h2a-h2b",
          name: "H-2A / H-2B — Trabajadores temporales",
          tags: [
            { label: "No inmigrante" },
            { label: "Estacional", tone: "info" },
          ],
          description:
            "H-2A para trabajo agrícola estacional; H-2B para empleos temporales no agrícolas (turismo, construcción, etc.).",
          bullets: [
            "Limitada a nacionales de países designados.",
            "El empleador debe demostrar escasez de trabajadores estadounidenses.",
            "H-2B tiene cupo anual de 66,000.",
          ],
        },
      ],
    },
    study: {
      title: "Visas de turismo y estudio",
      intro:
        "Estas visas son para visitas temporales con propósitos específicos como turismo, negocios cortos, estudios o programas de intercambio.",
      sections: [
        {
          id: "b",
          name: "B-1 / B-2 — Turismo y negocios",
          tags: [{ label: "No inmigrante" }, { label: "Visita temporal" }],
          description:
            "B-1 para visitas de negocios (reuniones, conferencias). B-2 para turismo, visitas familiares o tratamientos médicos.",
          bullets: [
            "Usualmente otorgada por hasta 6 meses por entrada.",
            "No permite trabajar ni estudiar a tiempo completo.",
            "Muchos países no requieren visa B y usan ESTA bajo el Visa Waiver Program.",
          ],
        },
        {
          id: "f1",
          name: "F-1 — Estudiante académico",
          tags: [{ label: "No inmigrante" }, { label: "Estudio" }],
          description:
            "Para estudiar en universidades, colegios, escuelas secundarias o programas de inglés acreditados.",
          bullets: [
            "Requiere admisión a una escuela aprobada por SEVP y un Formulario I-20.",
            "Permite trabajar limitadamente en el campus y bajo programas como CPT/OPT.",
            "OPT permite hasta 12 meses de trabajo después de graduarse (36 si es STEM).",
          ],
        },
        {
          id: "m1",
          name: "M-1 — Estudiante vocacional",
          tags: [{ label: "No inmigrante" }, { label: "Vocacional" }],
          description:
            "Para programas de formación técnica o vocacional no académica.",
          bullets: [
            "No permite trabajar durante los estudios (excepto entrenamiento práctico al final).",
            "Duración limitada al programa más 30 días.",
          ],
        },
        {
          id: "j1",
          name: "J-1 — Visitante de intercambio",
          tags: [{ label: "No inmigrante" }, { label: "Intercambio" }],
          description:
            "Para programas de intercambio: au pair, prácticas, investigadores, médicos visitantes, profesores, estudiantes secundarios, etc.",
          bullets: [
            "Patrocinado por un programa designado por el Departamento de Estado.",
            "Algunos titulares quedan sujetos a la regla de residencia de 2 años en su país.",
            "Subcategorías muy diversas con reglas propias.",
          ],
        },
      ],
    },
    residence: {
      title: "Residencia permanente (Green Card)",
      intro:
        "La residencia permanente legal (LPR) o Green Card permite vivir y trabajar indefinidamente en EE.UU. Se obtiene por familia, empleo, lotería, inversión o protección humanitaria.",
      sections: [
        {
          id: "familia",
          name: "Por familia",
          tags: [{ label: "Inmigrante" }, { label: "Patrocinador familiar" }],
          description:
            "Familiares directos de ciudadanos (cónyuges, hijos, padres) y categorías de preferencia para familiares de residentes.",
          bullets: [
            "Familiares inmediatos de ciudadanos: sin límite numérico anual.",
            "Categorías de preferencia (F1, F2, F3, F4): sujetas a límites y tiempos de espera.",
            "Proceso vía Formulario I-130 (Petición de Familiar Extranjero).",
          ],
        },
        {
          id: "empleo",
          name: "Por empleo (EB-1 a EB-5)",
          tags: [{ label: "Inmigrante" }, { label: "Empleador patrocina" }],
          description:
            "Cinco categorías de preferencia basadas en empleo, desde habilidad extraordinaria hasta inversión.",
          bullets: [
            "EB-1: habilidad extraordinaria, profesores, ejecutivos multinacionales.",
            "EB-2: profesionales con grado avanzado o habilidad excepcional (incluye NIW).",
            "EB-3: profesionales, trabajadores calificados y no calificados.",
            "EB-4: inmigrantes especiales (religiosos, ciertos jóvenes, etc.).",
            "EB-5: inversión de capital con creación de empleos.",
          ],
        },
        {
          id: "dv",
          name: "Lotería de visas (DV)",
          tags: [{ label: "Inmigrante" }, { label: "Selección aleatoria", tone: "warn" }],
          description:
            "El Programa de Visas de Diversidad otorga 50,000 visas anuales a personas de países con baja inmigración a EE.UU.",
          bullets: [
            "Inscripción anual gratuita en dvprogram.state.gov.",
            "Requiere educación secundaria o experiencia laboral calificada.",
            "Selección por sorteo aleatorio; ser seleccionado no garantiza la visa.",
          ],
        },
        {
          id: "green-card",
          name: "Proceso de ajuste de estatus (AOS) y proceso consular",
          tags: [{ label: "Inmigrante" }],
          description:
            "Los dos caminos para obtener la Green Card una vez aprobada la petición.",
          bullets: [
            "AOS: Formulario I-485, presentado dentro de EE.UU.",
            "Proceso consular: entrevista en la embajada/consulado del país de origen.",
            "La Green Card debe renovarse cada 10 años (Formulario I-90).",
            "Un residente puede perder su estatus por ausencias prolongadas o ciertos delitos.",
          ],
        },
      ],
    },
    citizenship: {
      title: "Ciudadanía y naturalización",
      intro:
        "La naturalización es el proceso por el cual un residente permanente se convierte en ciudadano estadounidense. Otorga derecho al voto, pasaporte de EE.UU. y plena protección consular.",
      reqTitle: "Requisitos generales (N-400)",
      requirements: [
        "Tener al menos 18 años.",
        "Ser residente permanente por al menos 5 años (3 si está casado/a con ciudadano).",
        "Presencia física continua de al menos 30 meses dentro de esos 5 años.",
        "Buen carácter moral.",
        "Saber leer, escribir y hablar inglés básico.",
        "Aprobar el examen de educación cívica.",
        "Jurar lealtad a la Constitución de EE.UU.",
      ],
      examTitle: "Examen de educación cívica",
      examText:
        "El examen incluye 10 preguntas de un banco oficial de 100. Hay que responder correctamente al menos 6. También se evalúa lectura, escritura y habla en inglés. Existen exenciones para adultos mayores y casos médicos.",
      processTitle: "Pasos del proceso",
      processSteps: [
        "Verificar elegibilidad y reunir documentación.",
        "Presentar el Formulario N-400 con la tarifa correspondiente.",
        "Asistir a la cita biométrica.",
        "Realizar la entrevista y los exámenes con un oficial de USCIS.",
        "Recibir decisión: aprobado, continuado o denegado.",
        "Asistir a la ceremonia de juramentación y recibir el Certificado de Naturalización.",
      ],
    },
    asylum: {
      title: "Asilo y refugio",
      intro:
        "El asilo es una protección humanitaria para personas que están en EE.UU. y han sufrido persecución (o tienen un temor fundado de sufrirla) por raza, religión, nacionalidad, opinión política o pertenencia a un grupo social particular.",
      whoTitle: "¿Quién puede solicitar asilo?",
      whoText:
        "Cualquier persona presente físicamente en EE.UU., independientemente de cómo haya entrado, puede solicitar asilo. Generalmente la solicitud debe presentarse dentro del primer año de llegada, salvo excepciones.",
      howTitle: "¿Cómo se solicita?",
      howSteps: [
        "Presentar el Formulario I-589 (Solicitud de Asilo y de Suspensión de Remoción).",
        "Asistir a la cita biométrica.",
        "Comparecer a la entrevista de asilo (caso afirmativo) o audiencia ante un juez (caso defensivo).",
        "Recibir decisión: aprobación, referencia a corte de inmigración, o negación.",
        "Tras un año con asilo aprobado, se puede solicitar la residencia permanente.",
      ],
      defWarn:
        "Las leyes y políticas de asilo cambian con frecuencia. Esta página es solo educativa: para casos reales consulta a un abogado de inmigración o una organización acreditada.",
    },
    glossary: {
      title: "Glosario de inmigración",
      intro:
        "Términos y siglas que aparecen con frecuencia en trámites migratorios.",
      terms: [
        { k: "USCIS", v: "Servicio de Ciudadanía e Inmigración (United States Citizenship and Immigration Services). Agencia federal que administra los beneficios migratorios." },
        { k: "DOS / NVC", v: "Departamento de Estado / National Visa Center. Procesa visas en consulados y embajadas." },
        { k: "I-94", v: "Registro de entrada/salida que indica el estatus migratorio y la fecha de salida autorizada." },
        { k: "I-130", v: "Petición de Familiar Extranjero, primer paso para inmigrar por familia." },
        { k: "I-140", v: "Petición de Trabajador Inmigrante, primer paso para inmigrar por empleo." },
        { k: "I-485", v: "Solicitud para Registrar Residencia Permanente o Ajustar Estatus dentro de EE.UU." },
        { k: "I-589", v: "Solicitud de Asilo y de Suspensión de Remoción." },
        { k: "I-765", v: "Solicitud de Autorización de Empleo (EAD)." },
        { k: "EAD", v: "Employment Authorization Document. Permiso de trabajo." },
        { k: "AOS", v: "Adjustment of Status. Cambio a residente permanente sin salir de EE.UU." },
        { k: "RFE", v: "Request for Evidence. Petición de pruebas adicionales por parte de USCIS." },
        { k: "NOID", v: "Notice of Intent to Deny. Aviso de intención de negar; permite responder antes de la decisión final." },
        { k: "Priority Date", v: "Fecha de prioridad: tu lugar en la fila para visas con cupo." },
        { k: "Visa Bulletin", v: "Boletín mensual del DOS que muestra qué fechas de prioridad están disponibles." },
        { k: "Public Charge", v: "Carga pública: análisis de si un solicitante depende excesivamente de beneficios públicos." },
        { k: "Parole", v: "Autorización temporal para entrar a EE.UU. por motivos humanitarios o de interés público." },
        { k: "TPS", v: "Estatus de Protección Temporal para nacionales de países en crisis." },
        { k: "DACA", v: "Acción Diferida para Llegados en la Infancia." },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      intro:
        "Respuestas a dudas comunes sobre trámites migratorios, redactadas con fines educativos.",
      items: [
        {
          q: "¿Puedo trabajar con una visa de turismo?",
          a: "No. La visa B-1/B-2 no autoriza empleo en EE.UU. Para trabajar necesitas una visa de empleo o autorización (EAD).",
        },
        {
          q: "¿Cuánto tarda el proceso de Green Card?",
          a: "Depende de la categoría y país de origen. Familiares inmediatos de ciudadanos pueden obtenerla en 12-24 meses, mientras que algunas categorías por empleo o familia pueden tardar 5-15 años.",
        },
        {
          q: "¿Puedo aplicar a la naturalización si tengo deudas o impuestos sin pagar?",
          a: "Las deudas civiles normales no descalifican, pero el incumplimiento tributario puede afectar el requisito de buen carácter moral. Es recomendable estar al día con el IRS antes de aplicar.",
        },
        {
          q: "¿La Green Card se pierde si vivo fuera de EE.UU.?",
          a: "Ausencias mayores a 6 meses presumen abandono de residencia; mayores a 1 año la rompen, salvo que tengas un permiso de reentrada (Form I-131).",
        },
        {
          q: "¿Mi cónyuge ciudadano me puede pedir mientras estoy fuera del país?",
          a: "Sí, mediante el proceso consular: I-130 + procesamiento en NVC + entrevista en el consulado de tu país.",
        },
        {
          q: "¿Cuál es la diferencia entre asilo y refugio?",
          a: "Es la misma protección, pero el refugio se solicita fuera de EE.UU., y el asilo se solicita estando ya en territorio estadounidense.",
        },
        {
          q: "¿Puedo estudiar con visa de trabajo?",
          a: "Sí, en general una persona en estatus de no inmigrante puede estudiar tiempo parcial siempre que mantenga su actividad principal autorizada.",
        },
        {
          q: "¿Qué hago si mi visa fue negada?",
          a: "Pide a la oficina los motivos por escrito, evalúa si puedes corregir el problema y considera consultar a un abogado de inmigración.",
        },
      ],
    },
    case: {
      title: "Mi caso",
      intro: "Resumen del estado de un caso migratorio. Esta página es solo un ejemplo educativo con datos ficticios.",
      labels: {
        name: "Nombre",
        id: "Identificación",
        country: "País de origen",
        caseName: "Nombre del caso",
        status: "Estado",
        active: "Caso activo",
        progress: "Avance del proceso",
      },
      stages: [
        "Recepción",
        "Biométricos",
        "Revisión",
        "Entrevista",
        "Decisión",
      ],
    },
    quiz: {
      title: "¿Qué visa me corresponde?",
      intro:
        "Este cuestionario es solo orientativo. Te sugiere categorías de visa que podrían ajustarse a tu situación. No reemplaza asesoría legal.",
      start: "Comenzar",
      next: "Siguiente",
      back: "Atrás",
      restart: "Volver a empezar",
      result: "Tu resultado orientativo",
      seeMore: "Ver detalles →",
      startProcess: "Iniciar proceso →",
      processStarted: "Caso creado a partir del cuestionario.",
      noMatch:
        "No encontramos una coincidencia clara con tus respuestas. Te recomendamos revisar el resto del sitio o consultar a un abogado.",
      contactLawyer: "Contactar un abogado por WhatsApp",
      questions: [
        {
          id: "q1",
          q: "¿Cuál es el propósito principal de tu viaje a EE.UU.?",
          options: [
            { label: "Trabajar", tags: ["work"] },
            { label: "Estudiar", tags: ["study"] },
            { label: "Visitar como turista o por negocios cortos", tags: ["tourism"] },
            { label: "Vivir permanentemente", tags: ["residence"] },
            { label: "Buscar protección por persecución", tags: ["asylum"] },
          ],
        },
        {
          id: "q2",
          q: "¿Tienes una oferta de empleo o empresa que te patrocine?",
          options: [
            { label: "Sí, una empresa estadounidense me ofrece empleo", tags: ["employer"] },
            { label: "Soy transferido desde una multinacional", tags: ["multinational"] },
            { label: "Tengo logros excepcionales en mi campo", tags: ["extraordinary"] },
            { label: "No aplica / no busco trabajo", tags: ["no-employer"] },
          ],
        },
        {
          id: "q3",
          q: "¿Tienes familiares ciudadanos o residentes en EE.UU.?",
          options: [
            { label: "Sí, cónyuge, hijos o padres ciudadanos", tags: ["family-immediate"] },
            { label: "Sí, familiares residentes permanentes", tags: ["family-pref"] },
            { label: "No / no aplica", tags: ["no-family"] },
          ],
        },
        {
          id: "q4",
          q: "¿Qué nivel de estudios o programa quieres realizar?",
          options: [
            { label: "Universitario / posgrado / inglés académico", tags: ["academic"] },
            { label: "Vocacional / técnico", tags: ["vocational"] },
            { label: "Programa de intercambio (au pair, prácticas, investigación)", tags: ["exchange"] },
            { label: "No aplica", tags: ["no-study"] },
          ],
        },
      ],
      results: {
        h1b: { name: "H-1B (trabajador especializado)", description: "Si tienes oferta de un empleador y un título universitario, esta es la categoría más común para trabajo profesional.", href: "/visas-trabajo#h1b" },
        l1: { name: "L-1 (transferencia intra-empresa)", description: "Si te transfieren desde una multinacional donde llevas al menos un año trabajando.", href: "/visas-trabajo#l1" },
        o1: { name: "O-1 (habilidad extraordinaria)", description: "Si tienes reconocimiento sostenido en ciencia, arte, negocios, deporte o entretenimiento.", href: "/visas-trabajo#o1" },
        f1: { name: "F-1 (estudiante académico)", description: "Si fuiste admitido a una universidad o programa académico aprobado por SEVP.", href: "/visas-turismo-estudio#f1" },
        m1: { name: "M-1 (estudiante vocacional)", description: "Si vas a un programa de formación técnica no académica.", href: "/visas-turismo-estudio#m1" },
        j1: { name: "J-1 (intercambio)", description: "Si participas en un programa designado de intercambio cultural, profesional o académico.", href: "/visas-turismo-estudio#j1" },
        b: { name: "B-1/B-2 (turismo y negocios)", description: "Para visitas temporales por turismo, familia, tratamientos médicos o reuniones de negocios cortos.", href: "/visas-turismo-estudio#b" },
        gcFamily: { name: "Green Card por familia", description: "Si tu cónyuge, padre o hijo ciudadano puede patrocinarte (Formulario I-130).", href: "/residencia#familia" },
        gcEmployment: { name: "Green Card por empleo (EB)", description: "Si un empleador patrocina tu residencia permanente.", href: "/residencia#empleo" },
        asylum: { name: "Asilo (I-589)", description: "Si tienes temor fundado de persecución por motivos protegidos y estás en EE.UU.", href: "/asilo" },
      },
    },
  },
};
