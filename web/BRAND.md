# Property Inspections UK: brand and launch notes

**Status: chosen by the owner (Dec 2026).** Lintel was dropped (sounds like "lentil", an unfamiliar word).
Nothing is bought or registered yet.

## Name and domain
Trading name **Property Inspections UK** (registered company stays Swift UK Property Investments Ltd, no. 15244665).
Domain `propertyinspectionsuk.co.uk` (unregistered on Nominet RDAP, 18 Dec 2026). Also buy `inspectionreports.co.uk`
and redirect it. The name matches the biggest UK search terms ("property inspection(s)" / "property inspector" about
880 a month, "property inspection reports" about 260). A domain does not rank by itself; pages, links and a Google
Business profile do the work.

**Before committing:** search UKIPO trade marks (classes 37 and 42), Companies House names and Google Maps for
"Property Inspections UK". It is a descriptive name, so it will be hard to trademark. The mailbox
`hello@propertyinspectionsuk.co.uk` on the site does not exist until the domain and email are set up.

## Logo
A house with an orange tick inside. The house uses the text colour, so it works on white and on navy.
Wordmark: "Property Inspections" in heavy system sans with a small spaced "UK" underneath.
Source: `MARK` in `build/gen.py`, `img/favicon.svg`. Icons and `img/og.png` were rendered from the same shapes with headless Chrome.
A designer should redraw it before print or signage; this is a clean working mark.

## Colour (all pairs checked for WCAG contrast)
| Token | Hex | Use |
|---|---|---|
| Navy `--navy` | `#0B1B3A` | hero, header strip, footer, headings |
| Blue `--ink-2` | `#1D3A78` | links, secondary accents |
| Orange `--accent` | `#FF6A1A` | buttons, highlights (navy text on it = 5.9:1) |
| Burnt orange `--accent-text` | `#B83D00` | orange used as *text* on white (5.7:1) |
| Warm white `--cream` | `#FFF7EC` | soft sections |
| Pale blue `--tint` | `#E7EEFF` | icon tiles, chips |
Why: the old sage green on cream were close in brightness, so it read flat. Navy plus one vivid accent gives a strong focal point (the quote button).

## SEO (UK demand from keyword data, Dec 2026)
- "handyman near me" ~18,100/mo (difficulty 13); "local handyman near me" 2,900; "handyman services near me" 1,600.
- "property maintenance" 3,600 (difficulty 1); "property maintenance near me" 1,600; "property maintenance company" 480; "property maintenance services" 480.
- **Niche with almost no competition:** "property inspection report" 260 (difficulty 2) plus visa/immigration variants
  ("property inspection report for spouse visa", "...for uk visa and immigration"). Worth its own page if you want to sell inspection reports.
- Home and town pages already target "property maintenance" and "<town>". "Handyman" is the bigger term: consider adding a
  handyman page and using "handyman" in the town-page titles/H2s where it is true to the service.
- Town pages must stay genuinely local (unique facts). Do not publish towns you do not serve.

## Before launch (carried over)
1. Buy the domain, then find/replace `propertyinspectionsuk.co.uk` and `hello@propertyinspectionsuk.co.uk` if different.
2. Verify every claim (insured, same-day replies, hours); review the draft privacy page.
3. Real photos and reviews; Google Business Profile; set up 301 redirects from the old site.
4. Proofread the town facts.

## Positioning update (Dec 2026)
Lead offer is now **property inspection reports** for letting agents and solicitors (Court of Protection and other client
matters); repairs/maintenance is the follow-on service. Primary CTA everywhere: "Book your next property inspection report".
New pages: `property-inspection-reports.html`, `inspection-reports-for-letting-agents.html`, `inspection-reports-for-solicitors.html`.
Search demand is small (property inspection ~880/mo, report ~260/mo, near-zero competition), so growth comes from direct outreach
to agencies and law firms, not from Google alone. Claims to confirm before launch: "fully insured", "same-day replies", price confirmed before the visit.

## Enquiry form (Cloudflare Workers + Resend)
The quote forms post to `/api/enquiry` (`functions/api/enquiry.js`), which emails the enquiry through Resend.
Set these in Cloudflare → Workers & Pages → swiftuk → Settings → Variables and Secrets (never in the repo):
- `RESEND_API_KEY` (encrypt it), `ENQUIRY_FROM` (an address on a domain verified in Resend), `ENQUIRY_TO` (the inbox that receives enquiries).
Deploys as a Worker with static assets (`wrangler.jsonc` at the repo root, `worker/index.js`; the built `web/dist` holds only public files). In the Cloudflare git build settings leave the root directory empty; build command `npm run build`; deploy command `npx wrangler deploy`. Not yet tested on Cloudflare.
