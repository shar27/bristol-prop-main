import type { ReactElement } from "react";
import { INSPECT_PAGES, POSTS, TOWNS, townPath } from "./content";
import { BlogIndexPage, BlogPostPage } from "./pages/Blog";
import AreasPage from "./pages/Areas";
import { CityPage } from "./pages/City";
import CommercialPage from "./pages/Commercial";
import HomePage from "./pages/Home";
import { InspectPage } from "./pages/Inspect";
import LandlordsPage from "./pages/Landlords";
import { PrivacyPage, ThankYouPage } from "./pages/Misc";

export interface AppRoute {
  /** Clean public URL: "/", "/landlords" or "/areas/". */
  url: string;
  element: ReactElement;
  /** Left out of the sitemap. */
  hidden?: boolean;
}

export const routes: AppRoute[] = [
  { url: "/", element: <HomePage /> },
  { url: "/landlords", element: <LandlordsPage /> },
  { url: "/commercial", element: <CommercialPage /> },
  { url: "/privacy", element: <PrivacyPage /> },
  { url: "/thank-you", element: <ThankYouPage />, hidden: true },
  ...INSPECT_PAGES.map((c, i) => ({ url: c.url, element: <InspectPage c={c} index={i} /> })),
  { url: "/areas/", element: <AreasPage /> },
  ...TOWNS.map((t) => ({ url: townPath(t.slug), element: <CityPage t={t} /> })),
  ...(POSTS.length ? [{ url: "/blog/", element: <BlogIndexPage /> }] : []),
  ...POSTS.map((p) => ({ url: `/blog/${p.slug}/`, element: <BlogPostPage post={p} /> })),
];

/** The file Cloudflare serves for a URL: "/x" -> x.html, "/x/" -> x/index.html. */
export function fileFor(url: string): string {
  if (url === "/") return "index.html";
  return url.endsWith("/") ? `${url.slice(1)}index.html` : `${url.slice(1)}.html`;
}
