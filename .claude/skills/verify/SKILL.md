---
name: verify
description: Check a change in the portfolio by really running the site and looking at it on a phone and on a desktop, from a fresh clone and without secrets, a database or sending mail. Use before committing a change to components, copy, prices, styles, motion, metadata, images, routes, the proxy or the contact form. Skip for docs-only or tests-only changes.
---

# Verify a change by running the site

Pages need no database, login or secrets. Two things here have effects outside this computer, and this recipe turns both off: the contact form emails the owner, and `npm run dev` runs migrations on whatever database `.env` names. So don't use `npm run dev`, and don't submit the form on the live site.

## 1. Fast checks

```bash
bash scripts/check.sh
```

Installs what is missing, then runs lint, types, knip and the tests.

## 2. Start the site

Run it in the background on a free port:

```bash
export PORT=3180
DATABASE_URL=postgresql://unused:unused@localhost:1/unused PASS_NODEMAILER= NEXT_PUBLIC_SENTRY_DISABLED=true \
  npx next dev > /tmp/portfolio-verify.log 2>&1 &
timeout 60 bash -c 'until curl -sf localhost:$PORT/robots.txt >/dev/null; do sleep 1; done'; tail -5 /tmp/portfolio-verify.log
```

- Variables set here win over `.env`, so mail stays off even on the owner's computer.
- If it says another dev server is already running, use the address it prints and leave that one alone: it may be the user's, with real keys. Don't submit the form there.

## 3. Look at what changed

Take the screenshots with Playwright, which can use the installed Chrome. A plain headless Chrome window can't get as narrow as a phone. The first visit to a page compiles it, so request it once before the shot:

```bash
shot() { curl -s -o /dev/null "localhost:$PORT/$1"; npx playwright screenshot --channel chrome --wait-for-timeout 4000 --viewport-size "$2" "http://localhost:$PORT/$1" "$3"; }
shot ''               390,844  verify-home-phone.png
shot 'landing-pages'  1440,900 verify-service-desktop.png
shot '#servicios'     390,844  verify-section.png
```

Without Chrome, run `npx playwright install chromium` once and drop `--channel chrome`.

- Open every screenshot and look at it, then delete the files.
- To see a section of the home, go to its anchor: `#servicios`, `#proyectos`, `#stack`, `#contacto`. With `--full-page`, sections below the fold can come out blank or half faded, because they appear on scroll. That is not a bug.
- The round black "N" at the bottom right is Next's dev badge. It can cover the WhatsApp button, which is not a bug either.
- For the menu, the form or the tool tabs in `/cv`, use an interactive browser.

## 4. Try something that should fail

Pick the case that would hurt if it were wrong, and compare with the known good answers:

| What | Expected |
| --- | --- |
| `curl -sI localhost:$PORT/en` | 307 to `/` |
| `curl -sI localhost:$PORT/no-existe` | 404 |
| `curl -sI localhost:$PORT/proyectos/no-existe` | 404 in dev. A production build answers 200 with the "not found" page, a known problem |
| `curl -s localhost:$PORT/ \| grep -o 'wa.me/[0-9]*' \| sort -u` | one line: `wa.me/573241149554` |
| `curl -s localhost:$PORT/llms.txt \| grep Precio` | the three prices the pages show |
| `curl -s -X POST -H 'Content-Type: application/json' -d '{}' localhost:$PORT/api/contact` | `Email service is not configured`: mail is off |
| The home with JavaScript off | every section visible |
| The home with reduced motion | nothing hidden |

The form's own answers (sent, refused, failed) are covered by tests with a fake mail transport, so there is no need to send one.

## 5. Production build

Run it when the change touches routes, metadata, images, `next.config.ts`, the proxy, `Env.ts` or a dependency. Stop the dev server first (`kill %1`), then:

```bash
export DATABASE_URL=postgresql://unused:unused@localhost:1/unused NEXT_PUBLIC_SENTRY_DISABLED=true
npx next build
PASS_NODEMAILER= npx next start > /tmp/portfolio-verify.log 2>&1 &
```

- Not `npm run build-local`: it runs migrations on the database in `.env`.
- In the route list, every `/en/...` page must be `○` (static). The `◐ /[locale]/...` lines are the shells for unknown addresses. Only `/api/*` and `opengraph-image` are `ƒ`.
- If it stops with `UpgradeNudgeError`, run it again: it only announces a newer Next.js. `SecurityFatalError` is different: tell the user.
- The build downloads the fonts from Google. With no network it fails there, and that is not your change.
- `NEXT_PUBLIC_SENTRY_DISABLED` also keeps it from uploading source maps.

## 6. Report

Show the commands with their output, or the screenshots, and say what you could not check. Read `/tmp/portfolio-verify.log` too: a page can answer 200 and still log an error. `/proyectos/*` already logs "Next.js encountered URL data during prerendering" in dev. Stop the servers you started.

## What this does not cover

Say so in the report when the change depends on one of these:

- That an email really reaches the owner. Only the live site has the password.
- Arcjet's bot rules: they only run with `ARCJET_KEY`.
- `npm run test:e2e`: its tests are out of date (see "Leftovers" in `CLAUDE.md`) and it runs migrations.
- What Google shows, and the social card inside WhatsApp: they read the production address.
