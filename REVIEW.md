# Review instructions

Failure in this repo means a client can't reach the owner (wrong WhatsApp number, a contact form that loses messages), the page promises a price or a result the owner didn't set, the site drops out of Google, or a command writes to the production database. That's always Important.

- A claim about behavior needs a file and a line as evidence.
- If a bug is part of a pattern, say so, so every case gets fixed.
- When a price, delivery time, case, testimonial or figure is added or changed, ask where it comes from. "What the page may say" in `CLAUDE.md` has the limits.
- When a WhatsApp button is added, check that its prefilled message is new: the message is how the owner knows which button a chat came from.
- When the contact route or form changes, check that a failed send still tells the visitor, and that the visitor's text only reaches the owner's inbox.
- When a page is added or renamed, check its canonical URL, `sitemap.ts` and `llms.txt/route.ts`. Flag any new locale or hreflang.
- When `robots.ts` or `src/proxy.ts` changes, check that they still agree on which bots get in.
- When a page reads request-time data, flag it unless it sits inside `<Suspense>`: every page is static today.
- When something animates, check that nothing stays hidden without JavaScript or with reduced motion.
- A new route under `src/app/api/` is public: the proxy skips `/api`, so nothing filters bots there. Ask what limits it.
- A schema change needs its migration in the same change, and a migration that drops or rewrites data is Important.
- Skip `package-lock.json`, `migrations/meta/`, `public/`, `openspec/`, `odd/`, and anything CI already checks (lint, format, types, unused code, tests, build).
- Style and naming are a Nit. Report five of those at most.
