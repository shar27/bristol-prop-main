import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { BOOK, EMAIL, NAV, PHONE, TEL } from "../content";
import { saveConsent, savedConsent, trackCall } from "../analytics";
import { Icon, LogoMark } from "./Icon";

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Bristol Property Maintenance, home">
      <LogoMark />
      <span>
        <b>Property Inspections</b>
        <small>UK</small>
      </span>
    </Link>
  );
}

function Header({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="top">
        <div className="wrap">
          <span>
            Inspection reports across the UK · Fully insured<span className="hide-sm"> · Open 8am–8pm, 7 days</span>
          </span>
          <span>
            <a href={`tel:${TEL}`}>{PHONE}</a>
            <span className="hide-sm">
              {" · "}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </span>
          </span>
        </div>
      </div>
      <header className={scrolled ? "site scrolled" : "site"}>
        <div className="wrap">
          <Brand />
          <nav className="main" aria-label="Main">
            <ul>
              {NAV.map(([to, label]) => (
                <li key={to}>
                  <Link to={to} aria-current={!to.includes("#") && to === pathname ? "page" : undefined}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link className="btn btn-primary nav-cta" to={BOOK}>
            Book an inspection
          </Link>
          <button className="burger" aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            <Icon name="menu" />
          </button>
        </div>
        <nav id="mobile-nav" className={open ? "mobile-nav open" : "mobile-nav"} aria-label="Mobile">
          {NAV.map(([to, label]) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
          <Link to={BOOK}>
            <strong>Book an inspection</strong>
          </Link>
        </nav>
      </header>
    </>
  );
}

function Footer({ onCookieSettings }: { onCookieSettings: () => void }) {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p style={{ marginTop: "1rem", maxWidth: "34ch" }}>
              Property inspection reports, repairs and maintenance for letting agents, solicitors, landlords and businesses across the UK.
            </p>
          </div>
          <div>
            <p className="fh">Services</p>
            <ul>
              <li><Link to="/property-inspection-reports">Property inspection reports</Link></li>
              <li><Link to="/inspection-reports-for-letting-agents">For letting agents</Link></li>
              <li><Link to="/inspection-reports-for-solicitors">For solicitors</Link></li>
              <li><Link to="/court-of-protection-property-inspection-report">Court of Protection</Link></li>
              <li><Link to="/mid-tenancy-inspection-report">Mid-tenancy inspections</Link></li>
              <li><Link to="/void-property-inspections">Void inspections</Link></li>
              <li><Link to="/property-condition-report">Condition reports</Link></li>
              <li><Link to="/#services">Repairs &amp; maintenance</Link></li>
              <li><Link to="/landlords">Landlords &amp; guaranteed rent</Link></li>
              <li><Link to="/commercial">Commercial</Link></li>
            </ul>
          </div>
          <div>
            <p className="fh">Company</p>
            <ul>
              <li><Link to="/#how">How it works</Link></li>
              <li><Link to="/#work">Recent work</Link></li>
              <li><Link to="/areas/">Areas we cover</Link></li>
              <li><Link to="/blog/">Guides</Link></li>
              <li><Link to="/#faq">FAQs</Link></li>
            </ul>
          </div>
          <div>
            <p className="fh">Contact</p>
            <ul>
              <li><a href={`tel:${TEL}`}>{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li>Open 8am–8pm, 7 days</li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Bristol Property Maintenance. All rights reserved.
          </span>
          <span>
            <Link to="/privacy">Privacy &amp; cookies</Link> ·{" "}
            <button type="button" onClick={onCookieSettings}>
              Cookie settings
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}

function ConsentBanner({ show, onChoose }: { show: boolean; onChoose: (v: "granted" | "denied") => void }) {
  return (
    <section className={show ? "consent show" : "consent"} id="consent" aria-label="Cookie consent">
      <p>
        We use cookies for analytics and to measure our advertising, only if you say yes. See our <Link to="/privacy">privacy &amp; cookies</Link> page.
      </p>
      <div className="cta-row">
        <button className="btn btn-primary" onClick={() => onChoose("granted")}>
          Accept
        </button>
        <button className="btn btn-ghost on-dark" style={{ borderColor: "#fff", color: "#fff" }} onClick={() => onChoose("denied")}>
          Decline
        </button>
      </div>
    </section>
  );
}

/** Scroll to the top on a new page, or to the #anchor in the link. Skips the first load: the browser already did it. */
function useScrollManager(pathname: string, hash: string) {
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
}

/** Cards, headings and steps fade in as they scroll into view (skipped for reduced motion). */
function useReveal(pathname: string) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("main .section .head, main .card, main .step, main .work, main .cta-row, main .prose h2, main .contact-grid > *"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const vh = window.innerHeight;
    for (const el of targets) {
      if (el.closest(".hero")) continue; // the hero has its own entrance
      if (el.getBoundingClientRect().top < vh) continue; // already on screen: leave it alone, no flash
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.className === el.className) : [el];
      el.style.setProperty("--d", Math.min(sibs.indexOf(el), 5) * 0.08 + "s");
      el.classList.add("rv");
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const [bannerOpen, setBannerOpen] = useState(false);

  useScrollManager(pathname, hash);
  useReveal(pathname);

  // Show the banner only until a choice is saved; load the tags straight away if it was "granted".
  useEffect(() => {
    const saved = savedConsent();
    if (saved === "granted") saveConsent("granted");
    else if (!saved) setBannerOpen(true);
  }, []);

  // Phone-call conversions: one listener for every tel: link on the page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="tel:"]');
      if (a) trackCall(a.hasAttribute("data-sticky"));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const choose = (v: "granted" | "denied") => {
    saveConsent(v);
    setBannerOpen(false);
  };
  const openBanner = () => setBannerOpen(true);

  return (
    <>
      <Header pathname={pathname} />
      <main id="main" key={pathname}>
        {children}
      </main>
      <Footer onCookieSettings={openBanner} />
      <div className="mbar">
        <a className="btn btn-ghost" href={`tel:${TEL}`} data-sticky>
          <Icon name="phone" size={20} /> Call now
        </a>
        <Link className="btn btn-primary" to={BOOK}>
          Book now
        </Link>
      </div>
      <ConsentBanner show={bannerOpen} onChoose={choose} />
    </>
  );
}
