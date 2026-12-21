import { PHONE, SCHEMA_BIZ } from "../content";
import { QuoteForm } from "../components/QuoteForm";
import { Seo } from "../components/Seo";
import { CallButton, CheckList, Crumbs, CtaRow, Home, Ico } from "../components/ui";

const BENEFITS = ["Guaranteed rent on contracts of up to 5 years", "No missed payments", "No agency fees", "Regular maintenance and cleaning included", "Light refurbishment to lift the quality of the property", "One point of contact, hassle-free"];

export default function LandlordsPage() {
  return (
    <>
      <Seo
        title="Landlord Services & Guaranteed Rent | Bristol Property Maintenance"
        desc={`Guaranteed rent for up to 5 years, no agency fees and hassle-free maintenance for landlords. From one landlord to another. Call ${PHONE}.`}
        path="/landlords"
        schema={[SCHEMA_BIZ]}
      />
      <section className="page-hero">
        <div className="wrap">
          <Crumbs><Home /> / Landlords</Crumbs>
          <p className="eyebrow" style={{ color: "var(--accent)" }}>For landlords</p>
          <h1>Less hassle. More predictable income.</h1>
          <p className="lead">Guaranteed rent, tidy turnarounds and maintenance handled for you.</p>
          <CtaRow><a className="btn btn-primary" href="#quote">Talk to us</a><CallButton /></CtaRow>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">From one landlord to another</p>
            <h2>We know what it takes to run a rental.</h2>
            <p>We’re landlords ourselves, so we know how frustrating the day-to-day can be. That’s why we offer a guaranteed rent service, paired with any light refurbishment needed to improve your property, and ongoing maintenance that keeps it in shape.</p>
            <CheckList items={BENEFITS} />
            <a className="btn btn-primary" href="#quote">Ask about guaranteed rent</a>
          </div>
          <img src="/img/landlord-bedroom.webp" width={900} height={598} loading="lazy" alt="A bright, well-presented bedroom in a rental property" />
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <div className="head"><p className="eyebrow">Also for landlords &amp; agents</p><h2>Everything between tenancies.</h2></div>
          <div className="grid g3">
            <article className="card"><Ico name="spark" /><h3>End of tenancy cleans</h3><p>Deep cleans and oven cleans so the property is ready for the next tenant.</p></article>
            <article className="card"><Ico name="roller" /><h3>Turnaround &amp; decorating</h3><p>Painting, minor repairs and refreshes that get the property back on the market quickly.</p></article>
            <article className="card"><Ico name="wrench" /><h3>Reactive repairs</h3><p>Plumbing, electrical, joinery and general repairs when a tenant reports an issue.</p></article>
          </div>
          <p style={{ marginTop: "1.5rem" }}>Need a record of how a rented property is being kept? Our sister business, Property Inspections UK, writes <a href="https://propertyinspectionsuk.co.uk/property-inspection-report-bristol" rel="noopener">property inspection reports in Bristol</a>, with a photo and number for every finding.</p>
        </div>
      </section>
      <section className="section dark" id="quote">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Landlord enquiry</p>
            <h2>Tell us about your property.</h2>
            <p className="lead">Location, size and what you’re looking for. We’ll come back to you the same day.</p>
          </div>
          <div className="form-card"><QuoteForm idp="l" title="Talk to us" sub="Select guaranteed rent or the service you need." /></div>
        </div>
      </section>
    </>
  );
}
