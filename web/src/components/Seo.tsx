import { SITE } from "../content";

interface SeoProps {
  title: string;
  desc: string;
  /** Clean public URL, e.g. "/landlords" or "/areas/". */
  path: string;
  schema?: object[];
  noindex?: boolean;
}

// React 19 hoists <title>, <meta> and <link> into <head> (on the server render and on client navigation).
export function Seo({ title, desc, path, schema = [], noindex }: SeoProps) {
  const url = SITE + path;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      {noindex && <meta name="robots" content="noindex" />}
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
    </>
  );
}
