import { Link } from "react-router";
import { PHONE, POSTS, SCHEMA_BIZ, SITE, TEL, plain, type Post } from "../content";
import { Seo } from "../components/Seo";
import { Crumbs, Home } from "../components/ui";

export function BlogIndexPage() {
  return (
    <>
      <Seo
        title="Guides: Property Inspection Reports | Inspections UK"
        desc="Plain guides to property inspection reports, condition reports and void property inspections for letting agents, landlords and solicitors."
        path="/blog/"
        schema={[SCHEMA_BIZ]}
      />
      <section className="page-hero">
        <div className="wrap">
          <Crumbs><Home /> / Guides</Crumbs>
          <h1>Guides</h1>
          <p className="lead">Practical guides on property inspections for letting agents, landlords and solicitors.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid g3">
            {POSTS.map((p) => (
              <Link key={p.slug} className="card area-card" to={`/blog/${p.slug}/`}>
                <h3>{p.h1}</h3>
                <p>{p.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function BlogPostPage({ post }: { post: Post }) {
  const path = `/blog/${post.slug}/`;
  return (
    <>
      <Seo
        title={post.title}
        desc={post.desc}
        path={path}
        schema={[
          SCHEMA_BIZ,
          { "@context": "https://schema.org", "@type": "Article", headline: plain(post.h1), description: plain(post.desc), datePublished: post.date, dateModified: post.date, mainEntityOfPage: SITE + path, author: { "@id": SITE + "/#business" }, publisher: { "@id": SITE + "/#business" }, image: SITE + "/img/og.png" },
        ]}
      />
      <section className="page-hero">
        <div className="wrap narrow">
          <Crumbs><Home /> / <Link to="/blog/">Guides</Link> / {post.h1.split(":")[0]}</Crumbs>
          <h1>{post.h1}</h1>
          <p className="lead">{post.lead}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow prose">
          {/* The guide text is HTML we write ourselves in src/data/posts.json, never user input. */}
          <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: post.body }} />
          <p className="note-date" style={{ color: "var(--muted)", fontSize: ".9rem" }}>Published {post.date}. Written by Bristol Property Maintenance. General guidance, not legal advice.</p>
          <div className="cta-row" style={{ marginTop: "1.5rem" }}>
            <Link className="btn btn-primary" to="/#quote">Get a free quote</Link>
            <a className="btn btn-ghost" href={`tel:${TEL}`}>{PHONE}</a>
          </div>
        </div>
      </section>
    </>
  );
}
