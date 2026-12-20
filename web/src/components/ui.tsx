import type { ReactNode } from "react";
import { Link } from "react-router";
import { EMAIL, PHONE, TEL, type IconName } from "../content";
import { Icon } from "./Icon";

export const Crumbs = ({ children }: { children: ReactNode }) => (
  <nav className="crumbs" aria-label="Breadcrumb">
    {children}
  </nav>
);

export const Home = () => <Link to="/">Home</Link>;

/** An example report page, shown in the hero. Sample data only. */
export function ReportMock() {
  return (
    <figure className="rep" aria-label="Example of a property inspection report page">
      <div className="rep-bar">
        <span>Example report</span>
        <span>Visit 2</span>
      </div>
      <div className="rep-body">
        <p className="rep-k">Property inspection report</p>
        <h2>12 Example Road</h2>
        <p className="rep-meta">Inspected 18 December 2026 &middot; Prepared for Example Lettings</p>
        <div className="rep-stats">
          <p><b>7</b>issues found</p>
          <p><b>3</b>fixed since last visit</p>
          <p><b>1</b>new</p>
        </div>
        <div className="rep-find">
          <div className="rep-photo" role="img" aria-label="Illustration of a ceiling stain"></div>
          <div>
            <p className="rep-n">Finding 3 <em>New</em></p>
            <h3>Bathroom: ceiling</h3>
            <p>Brown stain about 30 cm across, directly above the bath. Damp to the touch. No active drip seen.</p>
          </div>
        </div>
      </div>
      <figcaption>Example data, not a real property</figcaption>
    </figure>
  );
}

/** Page hero for the pages that carry the report mockup beside the intro. */
export function ReportHero({ children }: { children: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="wrap hero2">
        <div>{children}</div>
        <ReportMock />
      </div>
    </section>
  );
}

export const CtaRow = ({ children }: { children: ReactNode }) => (
  <div className="cta-row" style={{ marginTop: "1.5rem" }}>{children}</div>
);

export const CallButton = ({ onDark = true }: { onDark?: boolean }) => (
  <a className={onDark ? "btn btn-ghost on-dark" : "btn btn-ghost"} href={`tel:${TEL}`}>
    {PHONE}
  </a>
);

export const ContactList = ({ hours = true }: { hours?: boolean }) => (
  <ul className="contact-list">
    <li><small>Call</small><a href={`tel:${TEL}`}>{PHONE}</a></li>
    <li><small>Email</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
    {hours && <li><small>Hours</small><span>8am–8pm, 7 days a week</span></li>}
  </ul>
);

export const CheckList = ({ items }: { items: ReactNode[] }) => (
  <ul className="list">
    {items.map((b, i) => (
      <li key={i}>
        <Icon name="check" />
        <span>{b}</span>
      </li>
    ))}
  </ul>
);

export const Ico = ({ name }: { name: IconName }) => (
  <div className="ico">
    <Icon name={name} />
  </div>
);

export const FaqList = ({ items }: { items: [string, string][] }) => (
  <>
    {items.map(([q, a]) => (
      <details key={q}>
        <summary>{q}</summary>
        <p>{a}</p>
      </details>
    ))}
  </>
);
