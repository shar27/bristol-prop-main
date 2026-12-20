# Bristol SEO: keep the existing rankings

The old site (React/CRA with a Node/Square backend, `bristolpropertymaintenance.co.uk`) already ranked. The rebuild keeps that.

## Done
- Domain, brand name and the tracking IDs (GA4 `G-5W84E43SZR`, Google Ads, Clarity) kept as they were on the old site (they are already in `web/src/analytics.ts`).
- Town URLs keep the OLD pattern `/<town>-property-maintenance` (`townPath()` in `web/src/content.ts`). All 27 old town URLs have a page in `web/src/data/towns.json` (written from general knowledge: proofread before launch).
- `web/public/_redirects` 301s the old `-handyman` URLs to their town page, and `/clearance`, `/clearance/get-quote`, `/joinery`, `/zero-percent-finance` to `/bristol-property-maintenance`. Rebuild those as real pages if they ranked or earned work.
- Leads: the quote form goes to the SAME admin portal as every other site (`/api/leads/intake`), tagged `Via bristolpropertymaintenance.co.uk`. No second portal.
- Removed with the old site: the Square payment / booking backend (`backend/`), the S3 uploader, EmailJS forms and the CI workflow. They remain in git history.

## Done (copy)
- Home page, nav, footer, town pages and FAQ rewritten around property maintenance. The inspection-report pages and the Swift guides were removed (they would duplicate Property Inspections UK).

## Before launch
- Replace the images that still show the old brand: `web/public/img/og.png`, `favicon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.ico`. The `work-*.webp` photos are shared with the Swift site: swap for this site's own jobs.
- Landlords and Commercial pages are still template copy (guaranteed rent etc.): confirm each claim is true for this business.
- Phone is 0333 360 6113 everywhere (`PHONE`/`TEL` in `web/src/content.ts`).
- Set `PORTAL_URL`, `LEADS_SECRET`, `RESEND_API_KEY`, `ENQUIRY_FROM`, `ENQUIRY_TO` in Cloudflare; build `npm run build`, deploy `npx wrangler deploy`. Check the preview, switch DNS, then submit the sitemap in Search Console.

Old town URLs covered: /bedminster-property-maintenance, /bishopston-property-maintenance, /bradley-stoke-property-maintenance, /bristol-property-maintenance, /clevedon-property-maintenance, /clifton-property-maintenance, /cotham-property-maintenance, /downend-property-maintenance, /easton-property-maintenance, /emersons-green-property-maintenance, /filton-property-maintenance, /fishponds-property-maintenance, /hanham-property-maintenance, /horfield-property-maintenance, /keynsham-property-maintenance, /kingswood-property-maintenance, /long-ashton-property-maintenance, /montpelier-property-maintenance, /nailsea-property-maintenance, /patchway-property-maintenance, /portishead-property-maintenance, /redland-property-maintenance, /st-george-property-maintenance, /stoke-bishop-property-maintenance, /totterdown-property-maintenance, /westbury-on-trym-property-maintenance, /yate-property-maintenance
