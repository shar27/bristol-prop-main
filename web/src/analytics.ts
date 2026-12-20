// Consent-gated analytics (UK PECR / UK GDPR). Nothing loads until the visitor accepts.
const GA_ID = "G-5W84E43SZR";
const ADS_ID = "AW-11182108205";
const CLARITY_ID = "rmi23hnrjp";
const CONV = {
  call: ADS_ID + "/zmB1CP7JmtkaEK3chdQp",
  sticky: ADS_ID + "/R7cjCMncm6MaEK3chdQp",
  lead: ADS_ID + "/2aQiCM_c0rkaEK3chdQp",
};
const KEY = "piuk-consent";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    clarity?: { (...args: unknown[]): void; q?: unknown[] };
  }
}

let loaded = false;
let leadPending = false;

export function savedConsent(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function saveConsent(value: "granted" | "denied") {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* private mode: the choice just isn't remembered */
  }
  if (value === "granted") loadTags();
}

function track(label: string) {
  window.gtag?.("event", "conversion", { send_to: label, value: 1.0, currency: "GBP" });
}

export function trackCall(sticky: boolean) {
  track(sticky ? CONV.sticky : CONV.call);
}

/** Fire the lead conversion on the thank-you page, now or as soon as tags load. */
export function trackLead() {
  if (loaded) track(CONV.lead);
  else leadPending = true;
}

export function loadTags() {
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // gtag needs the real `arguments` object, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  window.gtag("config", ADS_ID);

  window.clarity =
    window.clarity ||
    function (...args: unknown[]) {
      (window.clarity!.q = window.clarity!.q || []).push(args);
    };
  const c = document.createElement("script");
  c.async = true;
  c.src = "https://www.clarity.ms/tag/" + CLARITY_ID;
  document.head.appendChild(c);

  if (leadPending) {
    leadPending = false;
    track(CONV.lead);
  }
}
