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
export const BOOK = "/#contact";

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
export const TOP_TOWNS = ["bristol", "bath", "clifton", "bedminster", "bishopston", "redland", "keynsham", "portishead", "filton", "yate", "kingswood", "downend"];

export const NAV: [to: string, label: string][] = [
  ["/#services", "Services"],
  ["/landlords", "Landlords"],
  ["/commercial", "Commercial"],
  ["/areas/", "Areas"],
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
  ["What does property maintenance cover?", "Day-to-day repairs and upkeep for homes, rentals and commercial buildings: handyman jobs, plumbing, electrics, decorating, joinery, roofing and gutters, cleaning, clearances and tenancy turnarounds."],
  ["Who do you work for?", "Landlords and letting agents, businesses and shared buildings, and homeowners. One-off repairs and regular maintenance are both fine."],
  ["How much does a quote cost?", "Nothing. Quotes are free and come with no obligation. Send a few photos with your request and we can usually give you a clearer price faster."],
  ["Are you insured?", "Yes. We’re fully insured, and we’re happy to send proof of cover to landlords, agents and commercial clients on request."],
  ["Which areas do you cover?", "We cover Bristol, Bath and the surrounding areas. Tell us your postcode in the quote form and we’ll confirm availability and timings."],
  ["Can you handle one-off jobs as well as ongoing maintenance?", "Yes. Plenty of customers call us for a single repair, others use us as their regular maintenance team for a whole portfolio. Both are fine."],
  ["How quickly can you start?", "It depends on the job and where you are, but we aim to respond to every enquiry the same day and book urgent repairs as soon as we can."],
];

export const SERVICE_OPTS = ["Handyman / general repairs", "Plumbing", "Electrical", "Painting & decorating", "Joinery", "Roofing & gutters", "Cleaning / end of tenancy", "Window & pressure washing", "Clearance & removals", "Commercial maintenance", "Guaranteed rent (landlords)", "Something else"];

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
  areaServed: { "@type": "City", name: "Bristol" },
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
  ["Which areas do you cover?", "We cover Bristol, Bath and the surrounding areas. Give us the property postcode when you book and we will confirm cover and timings."],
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

export const INSPECT_PAGES: InspectPageConfig[] = []; // inspection-report pages are not used on this site

export const join = (items: string[]) => (items.length === 1 ? items[0] : items.slice(0, -1).join(", ") + " and " + items[items.length - 1]);
