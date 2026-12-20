import { useEffect } from "react";
import { Link } from "react-router";
import { EMAIL, PHONE, TEL } from "../content";
import { trackLead } from "../analytics";
import { Icon } from "../components/Icon";
import { Seo } from "../components/Seo";

export function ThankYouPage() {
  useEffect(() => trackLead(), []);
  return (
    <>
      <Seo title="Thank you | Bristol Property Maintenance" desc="Thanks for your enquiry. We'll be in touch shortly." path="/thank-you" noindex />
      <section className="section">
        <div className="wrap narrow center">
          <div className="ico" style={{ width: 72, height: 72, margin: "0 auto 1.5rem", borderRadius: "50%", background: "var(--tint)", color: "var(--navy)", display: "grid", placeItems: "center" }}>
            <span style={{ width: 38 }}><Icon name="check" /></span>
          </div>
          <h1>Thanks, we’ve got it.</h1>
          <p className="lead">We’ll reply to your enquiry the same day, usually within a couple of hours during opening times (8am–8pm).</p>
          <p>Need it sooner? Call <a href={`tel:${TEL}`}><strong>{PHONE}</strong></a>.</p>
          <Link className="btn btn-ghost" to="/">Back to home</Link>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found | Bristol Property Maintenance" desc="That page doesn't exist." path="/404" noindex />
      <section className="section">
        <div className="wrap narrow center">
          <h1>We couldn’t find that page.</h1>
          <p className="lead">It may have moved. Try one of these instead.</p>
          <div className="cta-row" style={{ justifyContent: "center" }}>
            <Link className="btn btn-primary" to="/">Home</Link>
            <Link className="btn btn-ghost" to="/#quote">Get a quote</Link>
            <a className="btn btn-ghost" href={`tel:${TEL}`}>{PHONE}</a>
          </div>
        </div>
      </section>
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      <Seo title="Privacy & Cookies | Bristol Property Maintenance" desc="How Bristol Property Maintenance uses your personal data and cookies." path="/privacy" />
      <section className="section">
        <div className="wrap narrow prose">
          <h1>Privacy &amp; cookies</h1>
          <p>Last updated: December 2026.</p>
          <h2>Who we are</h2>
          <p>Bristol Property Maintenance is a trading name of Swift UK Property Investments Ltd (company number 15244665). We are the controller of personal data collected on this website and through our work. Contact: <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or {PHONE}.</p>
          <h2>What we collect and why</h2>
          <p>When you send an enquiry we collect your name, phone number, email, postcode and your message. We use this only to reply, quote and carry out work you ask for. Our lawful basis is taking steps at your request before a contract, and our legitimate interest in running our business.</p>
          <p>When we carry out an inspection we also record details of the property, such as its address, photographs and written findings, and the name and contact details of the person who instructed us. We use these to produce the report and send it to the person who asked for it, and to keep an accurate record of the work.</p>
          <h2>Who sees it</h2>
          <p>Enquiries are delivered to us by email through our email service provider (Resend). This website is hosted by Cloudflare. Reports are sent to the person or organisation that instructed us, and we do not sell your data or use it for third-party marketing. Some of these providers process data outside the UK, under the safeguards required by UK data protection law.</p>
          <h2>How long we keep it</h2>
          <p>We keep enquiry details for as long as needed to respond and for our records, then delete or anonymise them. We keep invoices and accounting records for as long as the law requires (currently six years), and inspection reports for as long as they are likely to be needed for the property or any dispute.</p>
          <h2>Cookies</h2>
          <p>We only set analytics and advertising cookies (Google Analytics, Google Ads, Microsoft Clarity) if you choose “Accept”. You can change your mind at any time using “Cookie settings” in the footer. Without consent, no such cookies are set.</p>
          <h2>Your rights</h2>
          <p>You can ask to see, correct or delete your data, or object to how we use it, by contacting us. You can also complain to the Information Commissioner’s Office (ico.org.uk).</p>
        </div>
      </section>
    </>
  );
}
