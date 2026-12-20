import { Link } from "react-router";
import { GROUP_ORDER, PHONE, SCHEMA_BIZ, TOWNS, townPath } from "../content";
import { Seo } from "../components/Seo";
import { CallButton, Crumbs, Home } from "../components/ui";

export default function AreasPage() {
  return (
    <>
      <Seo
        title="Areas We Cover | Bristol Property Maintenance"
        desc={`Property repairs, maintenance and landlord services across Bristol, Bath and the surrounding areas. Find your town or city, or call ${PHONE} to check we cover you.`}
        path="/areas/"
        schema={[SCHEMA_BIZ]}
      />
      <section className="page-hero">
        <div className="wrap">
          <Crumbs><Home /> / Areas</Crumbs>
          <h1>Areas we cover</h1>
          <p className="lead">We cover Bristol, Bath and the surrounding areas. These pages give local detail for the towns and cities we’re asked about most. If yours isn’t listed, ask. We may still be able to help.</p>
          <div className="cta-row" style={{ marginTop: "1.5rem" }}>
            <Link className="btn btn-primary" to="/#quote">Get a free quote</Link>
            <CallButton />
          </div>
        </div>
      </section>
      {GROUP_ORDER.map((g, i) => (
        <section key={g} className={i % 2 ? "section alt" : "section"}>
          <div className="wrap">
            <h2>{g}</h2>
            <div className="grid g3">
              {TOWNS.filter((t) => t.group === g).map((t) => (
                <Link key={t.slug} className="card area-card" to={townPath(t.slug)}>
                  <h3>{t.name}</h3>
                  <p>All of {t.name} and nearby</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
