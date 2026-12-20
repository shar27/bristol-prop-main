import towns from "./data/towns.json";
import posts from "./data/posts.json";
import groups from "./data/groups.json";

export const DOMAIN = "bristolpropertymaintenance.co.uk"; // the existing live domain: keep it so rankings carry over
export const SITE = `https://${DOMAIN}`;
export const PHONE = "0333 360 6113";
export const TEL = "03333606113";
export const EMAIL = `hello@${DOMAIN}`;
/** Town page URL. Same pattern as the old site (/bedminster-property-maintenance) so existing rankings and links keep working. */
export const townPath = (slug: string) => `/${slug}-property-maintenance`;
export const BOOK = "/property-inspection-reports#quote";

export interface Town {
  slug: string;
  name: string;
  group: string;
  council: string;
  postcodes: string;
  areas: string[];
  nearby: string[];
  housing: string;
  issues: string;
  landlord: string;
  q: string;
  a: string;
}
export interface Post {
  slug: string;
  date: string;
  title: string;
  desc: string;
  h1: string;
  lead: string;
  body: string;
}

export const TOWNS = towns as Town[];
export const POSTS = posts as Post[];
export const GROUP_ORDER = groups as string[];
export const BY_SLUG: Record<string, Town> = Object.fromEntries(TOWNS.map((t) => [t.slug, t]));
export const TOP_TOWNS = ["london", "birmingham", "manchester", "liverpool", "leeds", "glasgow", "sheffield", "edinburgh", "bristol", "cardiff", "newcastle", "high-wycombe"];

export const NAV: [to: string, label: string][] = [
  ["/property-inspection-reports", "Reports"],
  ["/inspection-reports-for-letting-agents", "Agents"],
  ["/inspection-reports-for-solicitors", "Solicitors"],
  ["/#services", "Repairs"],
  ["/areas/", "Areas"],
  ["/blog/", "Guides"],
];

export type IconName =
  | "check" | "shield" | "clock" | "pound" | "pin" | "wrench" | "drop" | "bolt" | "roller" | "saw" | "roof"
  | "spark" | "hose" | "van" | "key" | "building" | "home" | "phone" | "menu";

export interface Service { icon: IconName; title: string; text: string }
export const SERVICES: Service[] = [
  { icon: "wrench", title: "Handyman & general repairs", text: "Doors, locks, shelving, flat-pack, leaks under the sink, the jobs that pile up. One visit, sorted." },
  { icon: "drop", title: "Plumbing", text: "Taps, toilets, radiators, leaks and blockages. Fixed properly, with the area left clean." },
  { icon: "bolt", title: "Electrical", text: "Sockets, lighting, fittings and fault-finding for homes and rentals." },
  { icon: "roller", title: "Painting & decorating", text: "Single rooms to whole-property refreshes. Tidy edges, proper prep, no mess left behind." },
  { icon: "saw", title: "Joinery", text: "Doors, skirting, shelving, flooring and fitted work, built or repaired to last." },
  { icon: "roof", title: "Roofing & gutters", text: "Roof repairs and gutter clearing before small problems become damp, rot and big bills." },
  { icon: "spark", title: "Cleaning & end of tenancy", text: "End of tenancy, deep cleans and oven cleans that help get deposits sorted and units re-let faster." },
  { icon: "hose", title: "Window & pressure washing", text: "Windows, driveways, patios and frontages brought back to looking cared for." },
  { icon: "van", title: "Clearance & removals", text: "House and flat clearances, rubbish removal and tidy-ups, handled and taken away." },
];

export type Faq = [question: string, answer: string];
export const FAQ: Faq[] = [
  ["What is in a property inspection report?", "A numbered list of findings. Each one has a photo, a heading and a short description of what we found, in a clear Word document with the property address, date and iteration number on the front."],
  ["Who are the reports for?", "Mainly letting agents and solicitors. Agents use them for periodic, mid-tenancy and void inspections. Solicitors use them for client property matters, including Court of Protection work."],
  ["Is it a survey or a valuation?", "No. It is a factual record of the condition we found on the day. It is not a structural survey, a valuation or legal advice."],
  ["How much does a quote cost?", "Nothing. Quotes are free and come with no obligation. Send a few photos with your request and we can usually give you a clearer price faster."],
  ["Are you insured?", "Yes. We’re fully insured, and we’re happy to send proof of cover to landlords, agents and commercial clients on request."],
  ["Which areas do you cover?", "We work across the UK. Tell us your postcode in the quote form and we’ll confirm availability and timings."],
  ["Can you handle one-off jobs as well as ongoing maintenance?", "Yes. Plenty of customers call us for a single repair, others use us as their regular maintenance team for a whole portfolio. Both are fine."],
  ["How quickly can you start?", "It depends on the job and where you are, but we aim to respond to every enquiry the same day and book urgent repairs as soon as we can."],
];

export const SERVICE_OPTS = ["Property inspection report", "Handyman / general repairs", "Plumbing", "Electrical", "Painting & decorating", "Joinery", "Roofing & gutters", "Cleaning / end of tenancy", "Window & pressure washing", "Clearance & removals", "Commercial maintenance", "Guaranteed rent (landlords)", "Something else"];

export const WORK: [image: string, caption: string][] = [
  ["work-regrout", "Bathroom regrout and reseal"],
  ["work-oven", "Oven deep clean"],
  ["work-bathroom", "Bathroom turnaround"],
  ["work-room", "Flat refresh"],
  ["work-flat", "Void property made ready"],
  ["work-fridge", "Fridge-freezer replacement"],
];

export const SCHEMA_BIZ = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": SITE + "/#business",
  name: "Bristol Property Maintenance",
  url: SITE,
  logo: SITE + "/img/icon-512.png",
  image: SITE + "/img/og.png",
  telephone: "+443333606113",
  email: EMAIL,
  priceRange: "Free quotes",
  areaServed: { "@type": "Country", name: "United Kingdom" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "20:00",
  },
};

// Structured data keeps plain apostrophes; the page text above it uses typographic ones.
export const plain = (s: string) => s.replaceAll("\u2019", "'");
export const faqSchema = (faq: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: plain(q), acceptedAnswer: { "@type": "Answer", text: plain(a) } })),
});

export const COMMON_FAQ: Faq[] = [
  ["Is the report a survey or valuation?", "No. It is a factual record of the condition we found on the day, with photos. It is not a structural survey, a valuation or legal advice."],
  ["Which areas do you cover?", "We work across the UK. Give us the property postcode when you book and we will confirm cover and timings."],
  ["What format is the report in?", "A Word document, so you can edit it, forward it or add it to a file. Each report carries the date and an iteration number."],
  ["Can you carry out any repairs we find?", "Yes. We are a property maintenance firm, so we can quote the repairs from the same findings, or you can use your own contractors."],
];

export interface InspectPageConfig {
  url: string; // clean URL, e.g. "/property-inspection-reports"
  title: string;
  desc: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  splitEyebrow: string;
  splitH2: string;
  splitP: string;
  bullets: string[];
  faq: Faq[];
  svcName: string;
  ctaLabel: string;
  formTitle: string;
  formSub: string;
  pre: string;
  audiences?: boolean; // the "who it is for" section, on the main reports page only
}

export const INSPECT_PAGES: InspectPageConfig[] = [
  {
    url: "/property-inspection-reports",
    title: "Property Inspection Reports UK | Book a Report",
    desc: "Photo-led property inspection reports for letting agents and solicitors across the UK. Every issue numbered, photographed and described. Call 0333 360 6113.",
    crumb: "Inspection reports", eyebrow: "Property inspection reports", h1: "Book your next property inspection report.",
    lead: "Clear, photographed findings on the condition of a property, for letting agents and solicitors across the UK.",
    splitEyebrow: "A report you can act on", splitH2: "Every issue photographed, numbered and described.",
    splitP: "We inspect the property and write up what we find in a consistent layout. Whoever receives it can see the issues at a glance and check each one against its photo.",
    bullets: ["Numbered findings, one photo each", "Property address, date and iteration on the cover", "A Word report you can edit and forward", "Repairs quoted from the same findings if you want them"],
    faq: COMMON_FAQ, svcName: "Property inspection report", ctaLabel: "Book your next property inspection report",
    formTitle: "Book a property inspection report", formSub: "Tell us the address and who it is for. We will confirm the date and price.", pre: "Property inspection report",
    audiences: true,
  },
  {
    url: "/inspection-reports-for-letting-agents",
    title: "Property Inspection Report for Letting Agents | Inspections UK",
    desc: "A property inspection report for letting agents: periodic, mid-tenancy and void visits, with a photo for every finding. Call 0333 360 6113.",
    crumb: "Letting agents", eyebrow: "For letting agents", h1: "Property inspection reports for letting agents that landlords actually read.",
    lead: "Periodic, mid-tenancy and void inspections, written up with a photo for every issue so you can send them on as they are.",
    splitEyebrow: "Built for agents", splitH2: "Less chasing, clearer reports.",
    splitP: "Landlords want to see what you saw. Each finding comes with its own photo and description, in the same layout every time, so you can compare one visit with the next.",
    bullets: ["Periodic and mid-tenancy inspections", "Void and vacant property checks", "Condition findings at the end of a tenancy", "Photographs of meter readings and key areas", "One contact for the report and any repairs that follow"],
    faq: [
      ...COMMON_FAQ,
      ["Can you inspect several properties for us?", "Yes. Tell us how many properties and where they are, and we will agree a schedule and price with you."],
      ["What does a letting agent property inspection report include?", "The date and time of the visit, a room-by-room record, and numbered findings that each have a photograph and a short factual description. Where an earlier report exists, we note what has been fixed, what is new and what has got worse."],
      ["How often should a letting agent inspect a managed property?", "Many agents inspect every six to twelve months, as set out in the tenancy agreement. Landlords normally need to give tenants at least 24 hours’ written notice. Void properties are often visited more often, as the landlord’s insurance requires."],
      ["Can the report go straight to the landlord?", "Yes. It is written so you can forward it as it is, with no editing needed. If you want your own notes added, tell us when you book."],
    ],
    svcName: "Property inspection reports for letting agents", ctaLabel: "Book your next property inspection report",
    formTitle: "Book an inspection for your agency", formSub: "Send the address and tenancy details. We will confirm the date and price.", pre: "Property inspection report",
  },
  {
    url: "/inspection-reports-for-solicitors",
    title: "Property Inspection Reports for Solicitors | Inspections UK",
    desc: "Factual, photographed property inspection reports for solicitors, including Court of Protection matters, across the UK. Dated and numbered. Call 0333 360 6113.",
    crumb: "Solicitors", eyebrow: "For solicitors", h1: "Property inspection reports for your clients’ matters.",
    lead: "Factual, photographed reports on a client’s property, including for Court of Protection work, with the date and iteration recorded on every report.",
    splitEyebrow: "Clear and consistent", splitH2: "A record that is easy to file and to compare.",
    splitP: "When you act for a client whose property needs checking, you need a dependable record. We report only what we find, with a photo for each issue, and number every visit so successive reports line up.",
    bullets: ["Court of Protection and deputyship property checks", "Other client and estate property matters", "Every issue photographed, numbered and described", "Date and iteration on every report", "Access arranged with you or your client’s representative"],
    faq: [...COMMON_FAQ, ["Do you give legal or valuation advice?", "No. We report factual condition only. Any legal conclusions or valuations remain for you and the relevant professionals."]],
    svcName: "Property inspection reports for solicitors", ctaLabel: "Book your next property inspection report",
    formTitle: "Book an inspection for a client matter", formSub: "Send the property address and your reference. We will confirm the date and price.", pre: "Property inspection report",
  },
  {
    url: "/court-of-protection-property-inspection-report",
    title: "Court of Protection Property Inspection Report | PIUK",
    desc: "Court of Protection property inspection reports for solicitors and deputies: dated, photographed and numbered findings you can file. Call 0333 360 6113.",
    crumb: "Court of Protection", eyebrow: "For solicitors and deputies", h1: "Court of Protection property inspection reports.",
    lead: "A factual, dated record of a client’s property, with a photograph for every finding, so you can show how it has been kept and what needs doing.",
    splitEyebrow: "Client property", splitH2: "A record you can rely on, visit after visit.",
    splitP: "Where someone cannot manage their own property, those acting for them often need to show its condition and what was done about it. We describe what we see and leave conclusions to the right specialist. Follow-up visits are compared with the last report.",
    bullets: ["A dated, numbered report for each visit", "Photographs of every finding and of key areas", "Comparison with the previous visit", "Neutral, factual wording with no opinion on cause or cost", "Repairs quoted from the same findings if you want them"],
    faq: [
      ["Do you give legal advice or valuations?", "No. We record the condition of the property. Legal and valuation questions stay with you and your other advisers."],
      ["Can you inspect on a regular schedule?", "Yes. Many clients ask for a visit every few months. Tell us how often and we will agree a schedule and price."],
      ["Can the report be used as evidence?", "It is a dated, photographed record of what we saw, written factually. Whether and how it is used is for you and the court to decide."],
    ],
    svcName: "Court of Protection property inspection reports", ctaLabel: "Book a Court of Protection inspection",
    formTitle: "Book an inspection", formSub: "Send the address and who the report is for. We will confirm the date and price.", pre: "Court of Protection / client property report",
  },
  {
    url: "/property-condition-report",
    title: "Property Condition Report | Inspections UK",
    desc: "A property condition report with a dated photo and number for every finding, for landlords, agents and solicitors. Call 0333 360 6113.",
    crumb: "Property condition report", eyebrow: "Property condition reports", h1: "Property condition reports with a photo for every finding.",
    lead: "A dated record of how a property looks on the day, written so you can compare it with the next one.",
    splitEyebrow: "What you get", splitH2: "Condition recorded clearly, then compared.",
    splitP: "We go through the property room by room and outside, and write up each issue with a number, a photograph and a short factual description. Not sure how this differs from an inventory? Read our guide to the difference.",
    bullets: ["Room-by-room condition record", "Numbered findings, each with a photograph", "External condition: roof line, gutters, walls and garden", "Visible safety points such as smoke and CO alarms", "A report you can forward or file without editing"],
    faq: [...COMMON_FAQ, ["How is this different from an inventory?", "An inventory lists contents and their condition item by item. A condition report records the condition of the property and what needs attention. Our guide on the difference covers it in full."]],
    svcName: "Property condition reports", ctaLabel: "Book a property condition report",
    formTitle: "Book a condition report", formSub: "Send the address and what you need. We will confirm the date and price.", pre: "Property condition report",
  },
  {
    url: "/void-property-inspections",
    title: "Void & Vacant Property Inspections | Inspections UK",
    desc: "Void and vacant property inspections for landlords and agents: regular visits with dated, photographed reports for insurers. Call 0333 360 6113.",
    crumb: "Void property inspections", eyebrow: "Void, vacant and empty properties", h1: "Void and vacant property inspections, recorded and photographed.",
    lead: "Regular visits to void, vacant and empty properties, each written up with dated photographs you can send to the landlord or insurer.",
    splitEyebrow: "Empty properties", splitH2: "Catch leaks, damp and break-ins early.",
    splitP: "Vacant and void properties deteriorate quickly and many insurers ask for documented checks. We visit on the schedule you need, check inside and out, and record what we find. Not sure how often? See our guide to void property inspections.",
    bullets: ["Weekly, fortnightly or monthly visits", "Inside and outside checked, every room photographed", "Meter readings noted on each visit", "Leaks, damp, mould, pests and signs of entry recorded", "Minor jobs such as clearing post can be done on the visit if you ask"],
    faq: [...COMMON_FAQ, ["How often should a void or vacant property be inspected?", "It depends on your insurance policy, which often sets the interval. Weekly or monthly is common. Check your policy wording, then tell us the schedule you need."], ["What is the difference between a void and a vacant property inspection?", "None in practice. Landlords and housing providers say “void”, insurers and security firms say “vacant” or “unoccupied”. Either way it is a regular, recorded check of an empty property, inside and out."]],
    svcName: "Void and vacant property inspections", ctaLabel: "Book void property inspections",
    formTitle: "Book void inspections", formSub: "Send the address, how often you need visits and who the report goes to.", pre: "Void property inspection",
  },
  {
    url: "/mid-tenancy-inspection-report",
    title: "Mid-Tenancy (Mid-Term) Inspection Report | Inspections UK",
    desc: "Mid-tenancy (mid-term) inspection reports for letting agents and landlords: numbered, photographed findings, ready to send. Call 0333 360 6113.",
    crumb: "Mid-tenancy inspection report", eyebrow: "Mid-tenancy inspections", h1: "Mid-tenancy inspection reports for agents and landlords.",
    lead: "A visit part-way through a tenancy, written up with a photo for every issue, so landlords see how the property is being kept.",
    splitEyebrow: "During the tenancy", splitH2: "Spot repairs early, show the landlord.",
    splitP: "A mid-tenancy inspection, also called a mid-term or periodic inspection, is a visit during a tenancy. Agents and landlords use it to check upkeep, spot repairs early and keep a record. We carry out the visit, photograph and number every finding, and send a report you can pass on. Tenants normally need at least 24 hours written notice, which you arrange.",
    bullets: ["Photographed, numbered findings", "Damp, mould, leaks and wear noted factually", "Visible safety points such as smoke and CO alarms", "Comparison with the check-in report or last visit", "Repairs quoted from the same findings"],
    faq: [...COMMON_FAQ, ["Who gives the tenant notice?", "You do, as the agent or landlord. Tell us the agreed date and time and we will attend."]],
    svcName: "Mid-tenancy inspection reports", ctaLabel: "Book a mid-tenancy inspection",
    formTitle: "Book an inspection", formSub: "Send the address, tenancy start date and access details.", pre: "Mid-tenancy inspection report",
  },
  ...(
    [["london", "London"], ["manchester", "Manchester"], ["northampton", "Northampton"], ["high-wycombe", "High Wycombe"]] as const
  ).map(([slug, name]): InspectPageConfig => ({
    url: `/property-inspection-report-${slug}`,
    title: `Property Inspection Report ${name} | Inspections UK`,
    desc: `Property inspection reports in ${name}: photographed, numbered findings for letting agents and solicitors. Call ${PHONE}.`,
    crumb: `Inspection reports in ${name}`, eyebrow: BY_SLUG[slug].group, h1: `Property inspection reports in ${name}.`,
    lead: `Periodic, mid-tenancy, void and client-property inspections in ${name}, each finding photographed and numbered.`,
    splitEyebrow: `In ${name}`, splitH2: `Inspections across ${name}.`,
    splitP: `We inspect properties across all of ${name} for letting agents and solicitors. Local repairs can be quoted from the same findings.`,
    bullets: ["Periodic and mid-tenancy inspections", "Void property checks", "Court of Protection and client property reports", `All of ${name} and the surrounding areas`, "Repairs quoted from the same findings"],
    faq: [COMMON_FAQ[0], [`Which parts of ${name} do you cover?`, `We cover all of ${name} and the surrounding areas. Add the postcode when you book and we will confirm timings.`], COMMON_FAQ[2]],
    svcName: `Property inspection reports in ${name}`, ctaLabel: `Book an inspection in ${name}`,
    formTitle: `Book an inspection in ${name}`, formSub: "Send the address and who the report is for.", pre: `Inspection report, ${name}`,
  })),
];

export const join = (items: string[]) => (items.length === 1 ? items[0] : items.slice(0, -1).join(", ") + " and " + items[items.length - 1]);
