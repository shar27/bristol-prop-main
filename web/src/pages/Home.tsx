import { Link } from "react-router";
import { BY_SLUG, FAQ, PHONE, SCHEMA_BIZ, SERVICES, TEL, TOP_TOWNS, WORK, faqSchema, townPath } from "../content";
import { ChatWidget } from "../components/ChatWidget";
import { Icon } from "../components/Icon";
import { QuoteForm } from "../components/QuoteForm";
import { Seo } from "../components/Seo";
import { ContactList, FaqList, Ico } from "../components/ui";

export default function HomePage() {
  return (
    <>
      <Seo
        title="Property Maintenance Bristol | Repairs & Handyman"
        desc="Property maintenance in Bristol, Bath and the surrounding areas for landlords, agents, businesses and homeowners. Handyman, plumbing, decorating and more. Free quotes. Call 0333 360 6113."
        path="/"
        schema={[SCHEMA_BIZ, faqSchema(FAQ)]}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Property maintenance in Bristol</p>
            <h1>Property maintenance in Bristol, <span>fixed properly.</span></h1>
            <p className="lead">Repairs, upkeep and turnarounds for landlords, letting agents, businesses and homeowners across Bristol, Bath and the surrounding areas. Tell us what needs doing and we quote before we start.</p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#contact">Get a free quote</a>
              <a className="btn btn-ghost" href={`tel:${TEL}`}><Icon name="phone" size={20} /> {PHONE}</a>
            </div>
            <p className="hero-note">One-off repairs or regular maintenance. Both are fine.</p>
          </div>
          <figure>
            <img src="/img/work-room.webp" width={640} height={560} alt="A room refreshed by our property maintenance team" />
          </figure>
        </div>
      </section>

      <div className="strip">
        <div className="wrap">
          <ul>
            <li><Icon name="check" />Free, no-obligation quotes</li>
            <li><Icon name="clock" />Same-day replies</li>
            <li><Icon name="shield" />Fully insured</li>
            <li><Icon name="pin" />Covering Bristol, Bath and the surrounding areas</li>
          </ul>
        </div>
      </div>

      <section className="section" id="services">
        <div className="wrap">
          <div className="head"><p className="eyebrow">What we do</p><h2>Repairs and maintenance, all under one roof.</h2><p className="lead">One team for the jobs that pile up.</p></div>
          <ul className="svc">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <span className="ico"><Icon name={s.icon} /></span>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ul>
          <p className="center" style={{ marginTop: "2.5rem" }}>Not on the list? <a href="#contact">Ask us</a>. We probably do it, or know who does.</p>
        </div>
      </section>

      <section className="section dark" id="how">
        <div className="wrap">
          <div className="head"><p className="eyebrow">How it works</p><h2>Ask, quote, fixed.</h2></div>
          <div className="steps">
            <div className="step"><h3>Tell us what you need</h3><p>Use the form or call. A photo or two helps us price it faster.</p></div>
            <div className="step"><h3>We quote it</h3><p>You get a clear price before any work starts, with no obligation.</p></div>
            <div className="step"><h3>We get it done</h3><p>We turn up, do the job properly and leave the area clean.</p></div>
          </div>
        </div>
      </section>

      <section className="section" id="who">
        <div className="wrap">
          <div className="head"><p className="eyebrow">Who we work for</p><h2>Landlords, businesses and homeowners.</h2></div>
          <div className="grid g3">
            <article className="card"><Ico name="key" /><h3>Landlords &amp; agents</h3><p>Repairs, turnarounds and end of tenancy cleans, plus a guaranteed rent option.</p><p style={{ marginTop: ".8rem" }}><Link to="/landlords"><strong>Landlord services →</strong></Link></p></article>
            <article className="card"><Ico name="building" /><h3>Commercial</h3><p>Planned and reactive maintenance for offices, shops and shared buildings.</p><p style={{ marginTop: ".8rem" }}><Link to="/commercial"><strong>Commercial services →</strong></Link></p></article>
            <article className="card"><Ico name="home" /><h3>Homeowners</h3><p>Repairs, decorating and improvements, with a fixed quote before we start.</p><p style={{ marginTop: ".8rem" }}><a href="#contact"><strong>Get a quote →</strong></a></p></article>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="wrap">
          <div className="head"><p className="eyebrow">Recent work</p><h2>The kind of job we do every day.</h2></div>
          <div className="work">
            {WORK.map(([img, caption]) => (
              <figure key={img}>
                <img src={`/img/${img}.webp`} width={640} height={560} loading="lazy" alt={caption} />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="areas">
        <div className="wrap">
          <div className="head"><p className="eyebrow">Areas we cover</p><h2>Property maintenance across Bristol, Bath and the surrounding areas.</h2><p className="lead">Pick your area for local detail, or ask if yours isn’t listed.</p></div>
          <ul className="chips">
            {TOP_TOWNS.map((x) => (
              <li key={x}><Link to={townPath(x)}>{BY_SLUG[x].name}</Link></li>
            ))}
            <li><Link className="more" to="/areas/">All areas →</Link></li>
          </ul>
        </div>
      </section>

      <section className="section alt" id="faq">
        <div className="wrap narrow">
          <div className="head"><p className="eyebrow">Questions</p><h2>Good to know before you call.</h2></div>
          <FaqList items={FAQ} />
        </div>
      </section>

      <section className="section dark" id="contact">
        <span id="quote"></span>
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>Let’s get it sorted.</h2>
            <p className="lead">Call us, email us, or send the form. We reply the same day.</p>
            <ContactList />
          </div>
          <div className="form-card">
            <QuoteForm idp="c" title="Get a free quote" sub="Tell us what needs doing. We reply the same day." pre="Handyman / general repairs" more="Property address and anything we should know" />
          </div>
        </div>
      </section>
      <ChatWidget />
    </>
  );
}
