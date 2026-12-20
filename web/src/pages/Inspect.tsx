import { EMAIL, PHONE, SCHEMA_BIZ, SITE, TEL, faqSchema, type InspectPageConfig } from "../content";
import { QuoteForm } from "../components/QuoteForm";
import { Seo } from "../components/Seo";
import { CallButton, CheckList, Crumbs, FaqList, Home, Ico, ReportHero } from "../components/ui";
import { Link } from "react-router";

export function InspectPage({ c, index }: { c: InspectPageConfig; index: number }) {
  return (
    <>
      <Seo
        title={c.title}
        desc={c.desc}
        path={c.url}
        schema={[
          SCHEMA_BIZ,
          { "@context": "https://schema.org", "@type": "Service", serviceType: "Property inspection report", name: c.svcName, provider: { "@id": SITE + "/#business" }, areaServed: { "@type": "Country", name: "United Kingdom" }, url: SITE + c.url },
          faqSchema(c.faq),
        ]}
      />
      <ReportHero>
        <Crumbs><Home /> / {c.crumb}</Crumbs>
        <p className="eyebrow" style={{ color: "var(--accent)" }}>{c.eyebrow}</p>
        <h1>{c.h1}</h1>
        <p className="lead">{c.lead}</p>
        <div className="cta-row" style={{ marginTop: "1.5rem" }}>
          <a className="btn btn-primary" href="#quote">{c.ctaLabel}</a>
          <CallButton />
        </div>
      </ReportHero>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{c.splitEyebrow}</p>
            <h2>{c.splitH2}</h2>
            <p>{c.splitP}</p>
            <CheckList items={c.bullets} />
          </div>
          <aside className="card facts">
            <h3>What is in every report</h3>
            <dl>
              <dt>Cover</dt><dd>Property address, date, who it is prepared for and the number of issues found.</dd>
              <dt>Findings</dt><dd>Each issue numbered, with a photo, a heading and a short description.</dd>
              <dt>Format</dt><dd>A Word document you can edit, forward or file. Each visit is numbered, so you can compare it with the last.</dd>
              <dt>Not included</dt><dd>It is not a structural survey, valuation or legal advice.</dd>
            </dl>
          </aside>
        </div>
      </section>

      {c.audiences && (
        <section className="section alt">
          <div className="wrap">
            <div className="head"><p className="eyebrow">Who it is for</p><h2>Reports for the people who instruct them.</h2></div>
            <div className="grid g2">
              <article className="card"><Ico name="key" /><h3>Letting agents</h3><p>Periodic, mid-tenancy and void inspections, written up so you can pass them straight to your landlord.</p><p style={{ marginTop: ".8rem" }}><Link to="/inspection-reports-for-letting-agents"><strong>Reports for letting agents →</strong></Link></p></article>
              <article className="card"><Ico name="building" /><h3>Solicitors</h3><p>Factual, photographed reports on a client’s property, including for Court of Protection matters.</p><p style={{ marginTop: ".8rem" }}><Link to="/inspection-reports-for-solicitors"><strong>Reports for solicitors →</strong></Link></p></article>
            </div>
          </div>
        </section>
      )}

      <section className="section dark" id="how">
        <div className="wrap">
          <div className="head"><p className="eyebrow">How it works</p><h2>Book, inspect, report.</h2></div>
          <div className="steps">
            <div className="step"><h3>Book</h3><p>Send the address, who the report is for and any access details. We confirm the date and price.</p></div>
            <div className="step"><h3>We inspect</h3><p>We go through the property and photograph and note every issue we find.</p></div>
            <div className="step"><h3>You get the report</h3><p>A clear numbered report to send on. Need repairs? We can quote them from the same findings.</p></div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap narrow">
          <div className="head"><p className="eyebrow">Questions</p><h2>Good to know before you book.</h2></div>
          <FaqList items={c.faq} />
        </div>
      </section>

      <section className="section dark" id="quote">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Book</p>
            <h2>{c.ctaLabel}.</h2>
            <p className="lead">Tell us the address and what you need. We reply the same day to confirm the date and price.</p>
            <ul className="contact-list">
              <li><small>Call</small><a href={`tel:${TEL}`}>{PHONE}</a></li>
              <li><small>Email</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><small>Hours</small><span>8am–8pm, 7 days a week</span></li>
            </ul>
          </div>
          <div className="form-card">
            <QuoteForm idp={`i${index}`} title={c.formTitle} sub={c.formSub} btn="Book my inspection" pre={c.pre} more="Property address and anything we should know" />
          </div>
        </div>
      </section>
    </>
  );
}
