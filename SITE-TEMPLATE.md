# Site template: how to turn this repo into a new brand/domain

This repo is a copy of the Property Inspections UK website (source of truth: the `swiftuk` repo, `web/` and `worker/`).
The same code is reused for each domain. **Only content and brand change; do not restructure the code.**
Claude Code: follow this file when asked to "set up this site for <domain/brand>".

## Rules that apply to EVERY domain (non-negotiable)
1. **One admin portal for all sites.** Every site's worker sends enquiries to the single existing portal (`PORTAL_URL` + `LEADS_SECRET`, the same values everywhere, endpoint `/api/leads/intake`). Never build, deploy or point at a second portal or a separate leads database. The worker sends the site's hostname and the portal stores it as `Via <domain>` in the lead's note, so you can tell the sites apart inside the one Leads inbox. Each site still needs its own `ENQUIRY_TO`/`ENQUIRY_FROM`/`RESEND_API_KEY`.
2. **Keep existing SEO.** If a domain is already live and ranking, keep its domain, its URLs (or 301 every changed URL in `web/public/_redirects`), its Google Analytics property and its search-friendly wording (e.g. "property maintenance Manchester"). Before replacing an old site, list its URLs from git history and write a `<SITE>-SEO.md` like `MANCHESTER-SEO.md`. Never ship with old URLs returning 404.
3. **Never reuse another brand's tracking IDs, company details or copy.**

## What is here
- `web/` React 19 + TypeScript + Vite site. `npm run build` also prerenders every page to static HTML (`web/scripts/prerender.mjs`) into `web/dist`.
- `worker/` Cloudflare Worker: serves `web/dist` and handles `POST /api/enquiry` (quote form, emailed via Resend). `worker/chat.js` is the optional chat assistant (runs in the one shared admin portal, which is NOT in this repo; its prompt is branded for Property Inspections UK, so leave it off on other brands).
- `wrangler.jsonc` Worker config (`name` must be unique per Cloudflare project).
- Not copied on purpose: `portal/` (private admin app for the original business), `dev.mjs`, `build/`.

## Per-site checklist (do all of it, in this order)
1. **Identity** in `web/src/content.ts`: `DOMAIN`, `SITE`, `PHONE`, `TEL`, `EMAIL`, `NAV`, `BOOK`, `SERVICES`, `TOP_TOWNS`. Then grep the whole of `web/` and `worker/` for the old strings and replace every hit:
   `propertyinspectionsuk.co.uk`, `Property Inspections UK`, `Swift UK`, `15244665`, `0333 360 6113`, `hello@`.
   Hits are in: `index.html`, `public/site.webmanifest`, `scripts/prerender.mjs`, `worker/enquiry.js`, `src/style.css` (comments), `src/components/{Layout,ChatWidget}.tsx`, `src/pages/*.tsx`.
2. **Colours/logo**: CSS variables at the top of `web/src/style.css` (see `web/BRAND.md`), logo/wordmark in `src/components/Layout.tsx`, and the images in `web/public/img/` (favicon.svg, favicon.ico, apple-touch-icon.png, icon-192/512.png, og.png). Replace every image that shows the old brand; keep the filenames.
3. **Pages**: rewrite page copy in `web/src/pages/` for the new business/offer. Delete pages and routes (`web/src/routes.tsx`) that do not apply, and remove them from `NAV` and the sitemap logic in `prerender.mjs`.
4. **Towns and guides**: `web/src/data/towns.json` and `posts.json` (rules in `web/src/data/README.md`). Only list places actually served; every fact must be true and local. Replace, do not leave the old ones.
5. **Only real claims**: remove or confirm "insured", "same-day replies", prices, reviews, company number, hours, addresses. Never invent testimonials or a local office.
6. **Worker/form**: in `worker/enquiry.js` update the email subject/branding. In Cloudflare set secrets `RESEND_API_KEY`, `ENQUIRY_FROM` (address on a Resend-verified domain), `ENQUIRY_TO`. Set `PORTAL_URL` and `LEADS_SECRET` to the SAME values as the other sites so every enquiry lands in the one admin portal (Leads); the lead note shows which domain it came from. Never create a second portal. Keep the chat widget off on other brands (its prompt is branded in `portal/chat.js`).
7. **Analytics**: `web/src/analytics.ts` holds the tracking IDs; use the new site's own (never another brand's). If the domain already ranks, keep its URLs: see `MANCHESTER-SEO.md` for the pattern (`townPath()`, `_redirects`).
8. **wrangler.jsonc**: change `name`.
9. **Verify**: `npm run build` must pass (it type-checks), then `npm run dev` and click through home, a town page, a guide, the form. Grep once more for old brand strings (step 1) and confirm zero hits.

## Deploy (Cloudflare Workers, git-connected)
Root directory empty; build command `npm run build`; deploy command `npx wrangler deploy`; custom domain added in Cloudflare; add the secrets from step 6.

## Rules
- Do not copy copy/images between sites without rewriting: identical text across domains is duplicate content and hurts SEO.
- Never commit secrets or `.env` files.
- Keep code identical across sites where possible so fixes can be copied back and forth.
