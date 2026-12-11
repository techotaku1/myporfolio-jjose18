# Client portfolio — get freelance clients through WhatsApp

Objective: rewrite the portfolio for clients instead of programmers (step 2 of the plan in the claude.ai project "Portafolio Freelance — Conseguir clientes por WhatsApp") and ship the code side of its SEO step (step 3).
Branch: `feat/client-portfolio`, one Conventional Commit per task. Delivery strategy `ask-on-risk` (forecast about 1300 authored lines, chain question deferred until a push is requested). RDD: `disabled/unmanaged`. Test runner: Vitest (`npm test`, needs a placeholder `DATABASE_URL`).
Uncommitted native CSS scroll-driven motion work found on `main` was set aside in `stash@{0}` ("wip: native css scroll-driven motion (set aside for feat/client-portfolio)") and must be restored with `git stash pop` on `main` after the merge.

## Specs

Source: the accepted plan from the first conversation of the claude.ai project (shared at `https://claude.ai/share/8885c359-abca-4c3f-b605-41257749c095`). Quotes are verbatim.

- **S1 — Hero.** "Nuevo H1: “Desarrollador web en Cali: páginas que te traen clientes por WhatsApp”, con un botón “Cotiza por WhatsApp” debajo."
- **S2 — Services.** "Servicios: 3 paquetes con precio “desde”, lo que incluye cada uno y el plazo de entrega. Por ejemplo: landing page, web para negocio y automatización de WhatsApp con n8n." Assumption: prices and delivery times come from the user; none are invented. Until given, the package renders without them.
- **S3 — Real cases.** "Casos reales: link a la web en vivo, una captura y el resultado. Pídele permiso a tu clienta para mostrar su landing." Assumption: the cases are the live sites found in `DEV/`: Vitaly Skin Care (`https://vitaly-skin-care.vercel.app`), Gold Lion Painting (`https://lionpaintingservicesfl.com`) and Artiefy (`https://artiefy.com`). "El resultado" is described as what was delivered; no metrics are invented. Client permission is the user's to confirm before pushing.
- **S4 — Testimonials.** "Testimonios: consigue 2 o 3, aunque sean de trabajos pequeños." Blocked on the user: testimonials are never fabricated.
- **S5 — Cleanup.** "Limpieza: quita los porcentajes y la jerga, y lleva el stack técnico al final. El CV y lo de reubicarte van en una página aparte, /cv, para reclutadores."
- **S6 — WhatsApp.** "WhatsApp: pon un botón flotante fijo en celular, con un mensaje prellenado distinto para cada servicio."
- **S7 — Measurement.** "Medición: registra cada clic en WhatsApp con Vercel Analytics o GA4. Así sabrás si la gente llega y no escribe, o si simplemente no llega." Finding: Vercel custom events need Pro (`https://vercel.com/docs/analytics/limits-and-pricing`) and the account is Hobby (no teams). Decision: cookieless Vercel Web Analytics for page views, and a distinct prefilled WhatsApp message per call to action so each chat shows where it came from. GA4 click events stay an option for the user (needs a measurement ID and a cookie notice).
- **S8 — Pages per service and case.** "Una página por servicio y por caso: /paginas-web-cali, /landing-pages, /automatizacion-whatsapp y /proyectos/[caso]. Hoy solo tienes una URL que pueda aparecer en Google."
- **S9 — Title and schema.** "Título de la página: “Desarrollador Web Freelance en Cali | Páginas Web y Automatización”. Agrega datos estructurados (schema) de tipo ProfessionalService con tu teléfono y la zona que atiendes."
- **S10 — Sitemap.** "Después de cada cambio: actualiza el sitemap y usa “Solicitar indexación” en Search Console." The sitemap is code; requesting indexing is the user's action.
- **S11 — Copy rule** (project instructions). "Los textos del sitio deben hablarle al cliente (beneficios, resultados, precios, confianza), no a programadores. Nada de jerga técnica en el copy."

Out of scope (user actions from the plan): prospecting by WhatsApp and Instagram, Workana/Upwork/Malt profiles, referrals, Google Business Profile, own domain, articles, "Hecho por Jose David" footers on client sites, requesting indexing.

## Tasks

| ID | Specs | Route | Status | Evidence |
| -- | ----- | ----- | ------ | -------- |
| T1 | S1, S5, S6, S11 | inline (one behavior, shared constants) | done `a2e753d` | RED 3/3 failing, GREEN 3/3 (`constants.test.ts`); hero checked at 1280 and 375 px |
| T2 | S2, S6, S11 | inline | done `0b6d37f` | three packages with their own WhatsApp message (covered by `constants.test.ts`); section checked at 1280 px |
| T3 | S5, S11 | inline | done `eceb65d` | `/cv` renders CV download, experience, AI section and relocation map with no console errors; home order is hero, services, projects, stack, contact (checked in the browser) |
| T4 | S3, S8 | inline | done `b562f96` | RED (module missing), GREEN 5/5 (`cases.test.ts`); `/proyectos/<slug>` 200 for the three cases, unknown slug 404; cards checked in the browser |
| T5 | S6, S8, S11 | inline | done `dc5c30b` | RED 2 failing, GREEN 5/5 (`constants.test.ts`); the three pages return 200 with one h1, a `Service` JSON-LD and the floating button carrying the package message |
| T6 | S9, S10 | inline | done `f3f408b` | RED 1 failing, GREEN 2/2 (`sitemap.test.ts`); `/sitemap.xml` lists 8 URLs, `llms.txt` links every service and case, home `<title>` matches S9 |
| T7 | S7 | inline | done | `@vercel/analytics@2.0.1` vetted (MIT, no dependencies, no known vulnerabilities, ~9.6M weekly downloads); `<Analytics />` in the root layout; `next build` generates 23/23 pages, every new page static |
| T8 | S2, S4 | — | blocked on user (prices, delivery times, testimonials) | — |

- T1: hero for clients (S1 headline and button, no percentage bars, no CV or relocation in the hero) and a `whatsappLink(message)` helper with one prefilled message per call to action.
- T2: services section with the three packages (includes, delivery time and price when given) and a WhatsApp button per package; navigation points to it.
- T3: `/cv` page for recruiters (CV download, relocation map, AI section, experience, education); the home keeps client sections, stack last, contact form without jargon.
- T4: real cases with live link and screenshot; `/proyectos/[caso]` pages.
- T5: `/paginas-web-cali`, `/landing-pages`, `/automatizacion-whatsapp`, each with its own floating WhatsApp message.
- T6: home title and description, ProfessionalService and Service schema, sitemap and `llms.txt` with the new URLs, `CONTENT_LAST_MODIFIED`.
- T7: Vercel Web Analytics page views (new dependency `@vercel/analytics`).
- T8: fill prices, delivery times and testimonials once the user provides them.

Routes: every unit edits the shared `constants.ts`/`data.ts` and the same CSS file, so no Writer trigger holds (no disjoint surfaces); all work runs inline.

## Log

- **L1** (2026-12-10, user): "https://claude.ai/share/8885c359-abca-4c3f-b605-41257749c095 de cauerdo a este prpeycto de claude.ai\n\nquiero que termines loq ue quiero en la primerla conversacion del prpyecto esta de lo que quiero lograr"
- **L1a** (original request inside the shared conversation): "como podemos hacer qu eme contacten por whatsapp directo que las empresas o particulares vean mi potafolio en google y me contraten por ahora nadie se me a contactado?" / "como hacer que eso pase ayudame" / "tambien dame el titulo y descripcion de este proyecto y la instruccion"
- **L2** (2026-12-10, user): "Con ODD"
- **L3** (2026-12-10): exploration. Nothing from step 2 exists yet: H1 "FULL STACK AI_DEV_", percentage bars, "VER MÁS" to `#contacto`, "ENVIAR TRANSMISIÓN", CV and relocation in the hero, one WhatsApp message for everything, `data-analytics` attributes with no consumer. Contained branch `feat/gsap-scroll-animations` deleted (tip `e532c5e`). Live case sites answer 200.
- L4 (2026-12-10): T1 done. Removed the unused `BRAND_ICONS` (social row left the hero). Run `check:deps` without `DATABASE_URL`, as the pre-commit hook does: with it set, knip reports a config hint for the `src/libs/I18n.ts` ignore that the hook never sees. Package prices and delivery times stay `null` until the user gives them (T8); the UI must render without them.
- L5 (2026-12-10), user, verbatim: "cuadno termines sube todo a prpduccion y apaga el pc". At close: merge, push `main` (production deploy) and schedule a shutdown with a delay the user can cancel.
- L6 (2026-12-10): T4 done. Gold Lion Painting and Artiefy are committed from this machine under the local identities `dimeloking` and `artiefy`; Artiefy is presented as team work ("Parte del equipo de desarrollo"). The old generic project cards and their art were removed; `PROJECTS` stays in `data.ts` only for `llms.txt` until T6.
- L7 (2026-12-10): T1-T7 done. Gate: lint, types, knip and 36 tests pass; `check:i18n` fails only on the known unused boilerplate keys. `build-local` cannot start PGlite here (EACCES on port 5432), so `next build` ran with a placeholder `DATABASE_URL`; the first run stopped on `UpgradeNudgeError` (Next 16.5.1 available), the retry passed. User actions left: enable Web Analytics in the Vercel dashboard, request indexing of the new URLs in Search Console, send prices, delivery times and testimonials (T8).
- Next step: merge into `main`, push, T8 when the user sends the data.
