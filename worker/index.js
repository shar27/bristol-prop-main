// Cloudflare Worker entry: serves the static site (via the ASSETS binding) and handles POST /api/enquiry.
import { onRequestPost, onRequest } from "./enquiry.js";
import * as chat from "./chat.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/enquiry") {
      return request.method === "POST" ? onRequestPost({ request, env }) : onRequest();
    }
    if (pathname === "/api/chat") return request.method === "POST" ? chat.onRequestPost({ request, env }) : chat.onRequest({ request, env });
    // The old site used /Landlords (capital L) and Google still has it indexed; paths are case-sensitive here.
    if (pathname === "/Landlords") return Response.redirect(new URL("/landlords", request.url).href, 301);
    return env.ASSETS.fetch(request);
  },
};
