import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import { fileFor, routes } from "./routes";

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}

/** Everything the prerender script writes: [url, file, hidden]. The 404 page is rendered from an unknown URL. */
export const pages = routes.map((r) => ({ url: r.url, file: fileFor(r.url), hidden: !!r.hidden }));
export const NOT_FOUND_URL = "/404-not-found";
