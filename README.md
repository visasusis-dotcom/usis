# Guía Educativa de Inmigración USA

Sitio educativo bilingüe (ES/EN) sobre visas, residencia, ciudadanía y asilo en Estados Unidos.
**No es un sitio oficial del gobierno.**

## Stack
- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- i18n por ruta (`/es`, `/en`)

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre http://localhost:3000 — redirige automáticamente a `/es`.

## Producción

```bash
npm run build
npm start
```

## Estructura

```
app/
  layout.tsx                     # Root (passthrough)
  globals.css                    # Tailwind + estilos base
  [locale]/
    layout.tsx                   # html/body, header, footer
    page.tsx                     # Home
    visas-trabajo/page.tsx       # H-1B, L-1, O-1, TN, H-2A/B
    visas-turismo-estudio/page.tsx
    residencia/page.tsx
    ciudadania/page.tsx
    asilo/page.tsx
    glosario/page.tsx
    faq/page.tsx
    cuestionario/page.tsx        # Quiz interactivo
components/
  Header, Footer, LangSwitcher,
  DisclaimerBar, Hero, TopicCard,
  PageHeader, VisaSectionList,
  TableOfContents, Quiz
lib/
  i18n.ts        # tipos y helpers
  dict.es.ts     # diccionario español
  dict.en.ts     # diccionario inglés
middleware.ts    # redirige `/` → `/es`
```

## Cómo añadir contenido

1. Edita `lib/dict.es.ts` y `lib/dict.en.ts` (ambos deben mantener la misma estructura).
2. Para una nueva sección de visa, añade un objeto a `pages.work.sections` (o la página correspondiente) con `id`, `name`, `tags`, `description`, `bullets`.
3. El `id` se usa como ancla URL (`#h1b`, etc.).

## Cuestionario

La lógica de mapeo de respuestas → recomendaciones está en
[components/Quiz.tsx](components/Quiz.tsx) en la función `deriveResults`.
Las opciones se etiquetan con `tags` en el diccionario y se combinan al final.

## Avisos legales

- El componente [DisclaimerBar](components/DisclaimerBar.tsx) muestra un aviso permanente.
- El footer incluye un párrafo legal indicando que el sitio no es asesoría legal.
- El cuestionario aclara que es solo orientativo.
