import { Link } from "react-router";
import { BY_SLUG, EMAIL, PHONE, SCHEMA_BIZ, SERVICES, SITE, TEL, faqSchema, type Faq, type Town, townPath } from "../content";
import { Icon } from "../components/Icon";
import { QuoteForm } from "../components/QuoteForm";
import { Seo } from "../components/Seo";
import { CallButton, CheckList, Crumbs, FaqList, Home, ReportHero } from "../components/ui";

export function cityMeta(t: Town) {
  const n = t.name;
  let title = `Property Maintenance in ${n} | Bristol Property Maintenance`;
  if (title.length > 60) title = `Property Maintenance in ${n} | Bristol PM`;
  let desc = `Property maintenance across all of ${n}: repairs, decorating, cleaning and landlord turnarounds. Free quotes, fully insured. Call ${PHONE}.`;
  if (desc.length > 160) desc = `Property maintenance across all of ${n}: repairs, decorating, cleaning and landlord turnarounds. Free quotes. Call ${PHONE}.`;
  return { title, desc };
}

export function CityPage({ t }: { t: Town }) {
  const n = t.name;
  const path = townPath(t.slug);
  const { title, desc } = cityMeta(t);
  const faq: Faq[] = [
    [`Which parts of ${n} do you cover?`, `We cover all of ${n} and the surrounding areas. Not sure about yours? Add your postcode to the quote form and we’ll confirm.`],
    [t.q, t.a],
    [`How do I get a free quote in ${n}?`, `Fill in the quote form on this page or call ${PHONE}. Tell us what needs doing; a photo or two helps. Quotes are free and come with no obligation.`],
  ];
  return (
    <>
      <Seo
        title={title}
        desc={desc}
        path={path}
        schema={[
          SCHEMA_BIZ,
          { "@context": "https://schema.org", "@type": "Service", serviceType: "Property maintenance", name: `Property maintenance in ${n}`, provider: { "@id": SITE + "/#business" }, areaServed: { "@type": "City", name: n }, url: SITE + path },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
              { "@type": "ListItem", position: 2, name: "Areas", item: SITE + "/areas/" },
              { "@type": "ListItem", position: 3, name: n, item: SITE + path },
            ],
          },
          faqSchema(faq),
        ]}
      />
      <ReportHero>
        <Crumbs><Home /> / <Link to="/areas/">Areas</Link> / {n}</Crumbs>
        <p className="eyebrow" style={{ color: "var(--accent)" }}>{t.group}</p>
        <h1>Property maintenance in {n}</h1>
        <p className="lead">Repairs, upkeep and turnarounds for landlords, agents, businesses and homeowners across all of {n} and the surrounding areas. Free quotes, fully insured.</p>
        <div className="cta-row" style={{ marginTop: "1.5rem" }}>
          <a className="btn btn-primary" href="#quote">Book an inspection report in {n}</a>
          <CallButton />
        </div>
      </ReportHero>

      <section className="section alt">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Property inspection reports</p>
            <h2>Inspection reports in {n}</h2>
            <p>We inspect and photograph properties in {n} for letting agents and solicitors, and write up every finding in a clear numbered report.</p>
            <p><a className="btn btn-primary" href="#quote">Book your next property inspection report</a></p>
          </div>
          <div>
            <CheckList items={["Periodic, mid-tenancy and void inspections", "Court of Protection and client property reports", "Repairs quoted from the same findings"]} />
            <p><Link to="/property-inspection-reports"><strong>What is in a report →</strong></Link></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Property in {n}</p>
            <h2>What {n} properties tend to need</h2>
            <p>{t.housing}</p>
            <p>{t.issues}</p>
          </div>
          <aside className="card facts">
            <h3>{n} at a glance</h3>
            <dl>
              <dt>Local authority</dt><dd>{t.council}</dd>
              <dt>Coverage</dt><dd>All of {n} and the surrounding areas</dd>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap split rev">
          <div>
            <p className="eyebrow">Landlords &amp; agents</p>
            <h2>Letting property in {n}</h2>
            <p>{t.landlord}</p>
            <CheckList items={["End of tenancy and deep cleans", "Repaints, repairs and quick turnarounds", "Reactive repairs when a tenant reports a problem"]} />
            <Link className="btn btn-ghost" to="/landlords">Landlord services &amp; guaranteed rent</Link>
          </div>
          <div>
            <p className="eyebrow">What we do</p>
            <h2>Services in {n}</h2>
            <ul className="list">
              {SERVICES.map((s) => (
                <li key={s.title}><Icon name="check" /><span>{s.title}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section dark" id="quote">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Book or enquire</p>
            <h2>Your {n} property.</h2>
            <p className="lead">Tell us what you need and where. We reply the same day.</p>
            <ul className="contact-list">
              <li><small>Call</small><a href={`tel:${TEL}`}>{PHONE}</a></li>
              <li><small>Email</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            </ul>
          </div>
          <div className="form-card">
            <QuoteForm idp="q" title={`Book an inspection or request a quote in ${n}`} sub="Include the property postcode so we can confirm cover." btn="Send my request" pre="Property inspection report" more="Property address and anything we should know" />
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap narrow">
          <div className="head"><p className="eyebrow">Questions</p><h2>{n} property maintenance FAQs</h2></div>
          <FaqList items={faq} />
          <p style={{ marginTop: "2rem" }}><strong>Also covering nearby:</strong></p>
          <ul className="chips">
            {t.nearby.map((x) => (
              <li key={x}><Link to={townPath(x)}>{BY_SLUG[x].name}</Link></li>
            ))}
            <li><Link className="more" to="/areas/">All areas →</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}
