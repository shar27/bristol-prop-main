import { PHONE, SCHEMA_BIZ } from "../content";
import { QuoteForm } from "../components/QuoteForm";
import { Seo } from "../components/Seo";
import { CallButton, CheckList, Crumbs, CtaRow, Home } from "../components/ui";

export default function CommercialPage() {
  return (
    <>
      <Seo
        title="Commercial Property Maintenance | Bristol Property Maintenance"
        desc={`Planned and reactive commercial property maintenance for offices, shops and shared buildings across Bristol, Bath and the surrounding areas. Fully insured. Free quotes. Call ${PHONE}.`}
        path="/commercial"
        schema={[SCHEMA_BIZ]}
      />
      <section className="page-hero">
        <div className="wrap">
          <Crumbs><Home /> / Commercial</Crumbs>
          <p className="eyebrow" style={{ color: "var(--accent)" }}>Commercial</p>
          <h1>Maintenance that keeps your premises working.</h1>
          <p className="lead">Planned and reactive maintenance for offices, shops and shared buildings, delivered by one accountable team.</p>
          <CtaRow><a className="btn btn-primary" href="#quote">Request a quote</a><CallButton /></CtaRow>
        </div>
      </section>
      <section className="section">
        <div className="wrap split rev">
          <div>
            <p className="eyebrow">One team, one invoice</p>
            <h2>Fewer contractors. Fewer headaches.</h2>
            <p>Facilities teams and managing agents don’t need five numbers for five trades. We cover the day-to-day repairs, the planned jobs and the clean-ups, with clear communication and fully insured work.</p>
            <CheckList items={["Reactive repairs: plumbing, electrical, joinery, decorating", "Planned maintenance and seasonal jobs", "Gutters, roofing repairs, window and pressure washing", "Cleaning, clearance and make-ready work between occupiers", "Proof of insurance supplied on request"]} />
            <a className="btn btn-primary" href="#quote">Discuss your premises</a>
          </div>
          <img src="/img/commercial-atrium.webp" width={800} height={933} loading="lazy" alt="A bright commercial atrium with glass-fronted offices" />
        </div>
      </section>
      <section className="section dark" id="quote">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Commercial enquiry</p>
            <h2>Tell us about the building.</h2>
            <p className="lead">What it is, where it is and what needs doing. We’ll reply the same day.</p>
          </div>
          <div className="form-card"><QuoteForm idp="m" title="Request a commercial quote" sub="Select Commercial maintenance, or the service you need." /></div>
        </div>
      </section>
    </>
  );
}
