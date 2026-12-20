// POST /api/chat: the website chat assistant. The model runs in the admin portal (it holds the AI key and the Leads inbox);
// this worker only checks the request, adds the visitor's IP for rate limiting, and passes it on with a shared secret.
// Settings: PORTAL_URL (e.g. https://admin.example.co.uk) and LEADS_SECRET (secret), the same values the enquiry form uses.
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin) { try { if (new URL(origin).host !== new URL(request.url).host) return json(403, { ok: false }); } catch { return json(403, { ok: false }); } }
  if (!/^application\/json\b/i.test(request.headers.get("Content-Type") || "")) return json(415, { ok: false });
  if (!env.PORTAL_URL || !env.LEADS_SECRET) return json(503, { ok: false, reply: "Sorry, the chat isn't available just now. Please call us on 0333 360 6113 or use the quote form." });
  let raw; try { raw = await request.text(); } catch { return json(400, { ok: false }); }
  if (raw.length > 8_000) return json(413, { ok: false });
  let b; try { b = JSON.parse(raw); } catch { return json(400, { ok: false }); }
  if (!b || !Array.isArray(b.messages)) return json(400, { ok: false });
  try {
    const r = await fetch(new URL("/api/public/chat", env.PORTAL_URL), {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.LEADS_SECRET}`, "X-Visitor-IP": request.headers.get("CF-Connecting-IP") || "" },
      body: JSON.stringify({ messages: b.messages.slice(-14) }), signal: AbortSignal.timeout(25_000),
    });
    return json(r.status === 200 || r.status === 429 || r.status === 503 ? r.status : 502, await r.json().catch(() => ({ ok: false })));
  } catch { return json(503, { ok: false, reply: "Sorry, the chat isn't available just now. Please call us on 0333 360 6113 or use the quote form." }); }
}
// GET /api/chat tells the page whether the chat is switched on, so no dead chat button is ever shown.
export const onRequest = ({ request, env } = {}) => request?.method === "GET" ? json(200, { enabled: !!(env?.PORTAL_URL && env?.LEADS_SECRET) }) : json(405, { ok: false });
