# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Project

Spanish-language portfolio of a freelance web developer in Cali, Colombia. Its job is to bring local business clients from Google to a WhatsApp chat; `/cv` is the one page for recruiters. It grew out of the ixartz Next.js boilerplate, so parts of the tree belong to an app that no longer exists (see "Leftovers"). This file has only what the code doesn't show.

## Checks

- `bash scripts/check.sh` runs lint, types, knip and the tests in one to three minutes and needs no secrets or database. A change is done when it passes. CI runs it on every push to `main` and on pull requests.
- `tests/acceptance/` reads the real pages over HTTP and holds what must not break: the WhatsApp number, prices, contact form, metadata and crawler files. It writes those values out instead of importing them, so when one fails, fix the app. Change the test only when the owner asked for a new value.
- The `verify` skill shows how to run the site and look at it. Use it for anything a visitor would notice.
- Run a single test file with `DATABASE_URL=postgresql://unused:unused@localhost:1/unused npx vitest run <file>`. `src/libs/Env.ts` refuses to load without that variable, even when nothing connects. Pass it on the command line, never in a file.
- Run `check:deps` without `DATABASE_URL`, as the pre-commit hook does. With it, knip loads `next.config.ts` and rejects an `ignore` entry the hook needs.
- If `check:types` complains about `.next/dev/types/validator.ts`, or can't find `LayoutProps`, run `npx next typegen` with that same placeholder. Those files are generated, and the ones `next dev` leaves behind don't pass this repo's `tsc` options.
- `check:i18n` always fails on unused boilerplate keys in `src/locales/en.json`. No page reads them, so that is not a regression.

## Production

- A push to `main` deploys to production through Vercel, so it needs an explicit request. Nothing else deploys: no Vercel CLI, no `checkly deploy`.
- Never run `db:migrate`, `db:studio` or `drizzle-kit` without approval: they connect to whatever `DATABASE_URL` the local `.env` names, which can be the production database on Neon.
- `npm run dev`, `test:e2e` and `build-local` need approval for the same reason. They start an in-memory database but don't hand its address to the migration step, which reads `.env` too. To see the site, use the `verify` skill: it starts only Next.js, with a database address that leads nowhere.
- If Drizzle asks whether a table was created or renamed, stop and ask. Answering "renamed" by mistake drops data.
- Never run `npm audit fix --force`. The remaining alerts are in release tooling (semantic-release, ultracite, i18n-check) and its only fix is a downgrade.

## What the page may say

- Nothing is invented: no testimonials, client counts, results or metrics until the owner sends them. Cases describe what was delivered, and Artiefy is presented as team work.
- Prices and delivery times in `SERVICES` were set by the owner. Change one only when asked; the page, the structured data and `llms.txt` all read it from there.
- The copy speaks to a business owner, not to programmers: benefits, prices and trust, no technical jargon. The technical stack goes last on the home, and the rest of it lives in `/cv`.
- Every WhatsApp button has its own prefilled message. That is how the owner knows which button a chat came from, because Vercel's free plan has no click events. Never reuse a message.

## Search engines

- The site has one language. `en` is only the routing locale the boilerplate left, while `<html lang>` is `es`. Don't add locales, hreflang or sitemap alternates: they would announce the same Spanish copy as duplicate content.
- `GOOGLE_SITE_VERIFICATION` in `AppConfig.ts` is public and hard-coded on purpose; removing it unverifies the site in Search Console. The property covers only the address in `SITE_URL`, which also feeds every canonical URL.
- `CONTENT_LAST_MODIFIED` feeds the sitemap. Bump it by hand, only when visible content changes: search engines ignore dates that move on every deploy.
- `robots.ts` and the Arcjet rule in `src/proxy.ts` must agree. Blocking AI bots in the proxy silently cancels the permission `robots.ts` gives them.
- The proxy matcher has to keep skipping `opengraph-image`, or crawlers get a redirect instead of the social card.
- New pages go in `sitemap.ts` and `llms.txt/route.ts` too.

## Rendering

- Every page is static. Keep new request-time reads (`cookies()`, `headers()`, `searchParams`) inside `<Suspense>`, and never use `new Date()` in rendered code, or Cache Components makes the route dynamic.
- `llms.txt/route.ts` reads only constants, so it prerenders by itself and needs no `dynamic` export.
- `src/libs/I18n.ts` reads the locale through `next/root-params`, which replaces `setRequestLocale`.
- Links to `/` and to nested pages pass a `{ pathname }` object. Typed routes accept `/cv` only by accident, as a value of `[locale]`.
- Arcjet packages stay in `serverExternalPackages`: their WASM doesn't resolve under Turbopack.

## Code

- UI copy is Spanish and lives in `src/components/portfolio/` (`constants.ts`, `caseStudies.ts`, `data.ts` and the components), not in next-intl messages.
- Environment variables go through `src/libs/Env.ts`, in both the schema and `runtimeEnv`, so a missing one fails the build instead of a visitor. `src/proxy.ts`, `src/libs/Arcjet.ts`, `next.config.ts` and the Sentry files read `process.env` on purpose.
- The contact form sends through Gmail with `PASS_NODEMAILER` and answers 503 without it. Never submit it for real to test it: it reaches the owner's inbox.
- nodemailer 10 needs the named import `import { createTransport } from 'nodemailer'`; the default one fails lint.
- Sentry 11: `withSentryConfig` comes from `@sentry/nextjs/config`, `reactComponentAnnotation` goes at its top level, and there is no `enableLogs`.
- No `useMemo` or `useCallback`, because the React Compiler does that. Avoid `useEffect` unless it syncs with something outside React.
- Components take one `props` parameter with an inline type and read `props.foo`. Named exports, except where Next.js needs a default; page components end in `Page`. Imports use `@/`.
- JSDoc starts with a present-tense sentence, then `@param`, `@returns` and `@throws`. Lint requires the first two.
- Test titles are third person, present tense, without "should", "works" or a final period. They say what the test shows, not how.
- Changes to locales, routing or the proxy are high risk here: a mistake takes pages out of Google without any visible error.

## Leftovers

Don't build on these, and don't delete them as a side effect of another change:

- The `counter` table, `/api/counter` and `src/locales/en.json`.
- `tests/e2e/`. `Sanity`, `I18n`, `Visual` and `Counter` target removed boilerplate pages. `AiTabs` and `ScrollAssembly` were written for this site, but look for sections and classes the home no longer has. Until they are rewritten, a red `test:e2e` says nothing about your change.
- Clerk is gone. Don't assume there are users or sign-in.
- `PORTFOLIO_HTML/`, `project/` and `cv/` are design sources, not part of the app. The first two are git-ignored.
