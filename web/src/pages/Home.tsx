import { Link } from "react-router";
import { BY_SLUG, FAQ, PHONE, SCHEMA_BIZ, SERVICES, TEL, TOP_TOWNS, WORK, faqSchema, townPath } from "../content";
import { ChatWidget } from "../components/ChatWidget";
import { Icon } from "../components/Icon";
import { QuoteForm } from "../components/QuoteForm";
import { Seo } from "../components/Seo";
import { ContactList, FaqList, Ico, ReportMock } from "../components/ui";

export default function HomePage() {
  return (
    <>
      <Seo
        title="Bristol Property Maintenance | Property Inspection Reports"
        desc="Property inspection reports for letting agents and solicitors across the UK. Every issue photographed, numbered and described. Repairs too. Call 0333 360 6113."
        path="/"
        schema={[SCHEMA_BIZ, faqSchema(FAQ)]}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Property inspection reports</p>
            <h1>Know the condition of any property, <span>photographed and numbered.</span></h1>
            <p className="lead">Inspection reports for letting agents and solicitors across the UK. Every issue gets a number, a photo and a plain description, in a report you can send straight on.</p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#contact">Book an inspection</a>
              <a className="btn btn-ghost" href={`tel:${TEL}`}><Icon name="phone" size={20} /> {PHONE}</a>
            </div>
            <p className="hero-note">Found something? We can quote the repair from the same findings.</p>
          </div>
          <ReportMock />
        </div>
      </section>

      <div className="strip">
        <div className="wrap">
          <ul>
            <li><Icon name="check" />Every finding numbered</li>
            <li><Icon name="clock" />Photo for every issue</li>
            <li><Icon name="shield" />Fully insured</li>
            <li><Icon name="pin" />Covering the UK</li>
          </ul>
        </div>
      </div>

      <section className="section" id="inspections">
        <div className="wrap">
          <div className="head"><p className="eyebrow">Who it is for</p><h2>Reports built for the people who rely on them.</h2></div>
          <div className="bento">
            <article className="b-lg">
              <Ico name="key" />
              <h3>Letting agents</h3>
              <p>Periodic and mid-tenancy inspections, void checks and condition reports, written up so you can forward them to landlords as they are. The same layout every visit, so one report compares with the next.</p>
              <p className="b-link"><Link to="/inspection-reports-for-letting-agents">Reports for letting agents &rarr;</Link></p>
            </article>
            <article>
              <Ico name="building" />
              <h3>Solicitors</h3>
              <p>Factual, dated reports on a client’s property, including Court of Protection matters.</p>
              <p className="b-link"><Link to="/inspection-reports-for-solicitors">Reports for solicitors &rarr;</Link></p>
            </article>
            <article>
              <Ico name="wrench" />
              <h3>Then we fix it</h3>
              <p>Each finding is already photographed, so the repair is quick to quote.</p>
              <p className="b-link"><a href="#services">Repairs &amp; maintenance &rarr;</a></p>
            </article>
          </div>
          <p className="center" style={{ marginTop: "2rem" }}><Link className="btn btn-primary" to="/property-inspection-reports">See what is in a report</Link></p>
        </div>
      </section>

      <section className="section alt" id="services">
        <div className="wrap">
          <div className="head"><p className="eyebrow">Repairs &amp; maintenance</p><h2>Found something? We can fix it.</h2><p className="lead">One team, from report to repair.</p></div>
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
          <div className="head"><p className="eyebrow">How it works</p><h2>Book, inspect, report.</h2></div>
          <div className="steps">
            <div className="step"><h3>Book the inspection</h3><p>Send the address and who the report is for. We confirm the date and price.</p></div>
            <div className="step"><h3>We inspect and photograph</h3><p>Every issue found is photographed, numbered and described.</p></div>
            <div className="step"><h3>You get the report</h3><p>A clear Word report, ready to send on. Repairs quoted from the same findings if you want them.</p></div>
          </div>
        </div>
      </section>

      <section className="section" id="who">
        <div className="wrap">
          <div className="head"><p className="eyebrow">Also for</p><h2>Landlords, businesses and homeowners.</h2></div>
          <div className="grid g3">
            <article className="card"><Ico name="key" /><h3>Landlords &amp; agents</h3><p>Repairs, turnarounds and end of tenancy cleans, plus a guaranteed rent option.</p><p style={{ marginTop: ".8rem" }}><Link to="/landlords"><strong>Landlord services →</strong></Link></p></article>
            <article className="card"><Ico name="building" /><h3>Commercial</h3><p>Planned and reactive maintenance for offices, shops and shared buildings.</p><p style={{ marginTop: ".8rem" }}><Link to="/commercial"><strong>Commercial services →</strong></Link></p></article>
            <article className="card"><Ico name="home" /><h3>Homeowners</h3><p>Repairs, decorating and improvements, with a fixed quote before we start.</p><p style={{ marginTop: ".8rem" }}><a href="#quote"><strong>Get a quote →</strong></a></p></article>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="wrap">
          <div className="head"><p className="eyebrow">Recent work</p><h2>The kind of job we do every day.</h2><p className="lead">Real jobs from real properties.</p></div>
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
          <div className="head"><p className="eyebrow">Areas we cover</p><h2>Property maintenance across the UK.</h2><p className="lead">We work in towns and cities across the UK. Here are some of the places we’re asked about most.</p></div>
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
            <QuoteForm idp="c" title="Book an inspection or get a quote" sub="Choose what you need. We reply the same day." pre="Property inspection report" more="Property address and anything we should know" />
          </div>
        </div>
      </section>
      <ChatWidget />
    </>
  );
}
