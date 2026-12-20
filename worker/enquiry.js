// Enquiry handler: POST /api/enquiry (called from worker.js)
// Receives the website quote form and emails it to the business through Resend.
// Settings (Cloudflare → Workers & Pages → swiftuk → Settings → Variables and Secrets):
//   RESEND_API_KEY  (secret)  your Resend key
//   ENQUIRY_FROM              e.g. Bristol Property Maintenance <enquiries@yourdomain>   (domain must be verified in Resend)
//   ENQUIRY_TO                the inbox that should receive enquiries (one address, or several separated by commas)

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const line = (s, max) => String(s ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);   // one line, no control characters
const text = (s, max) => String(s ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "").trim().slice(0, max);

export async function onRequestPost({ request, env }) {
  // Only accept submissions from this site's own pages.
  const origin = request.headers.get("Origin");
  if (origin) { try { if (new URL(origin).host !== new URL(request.url).host) return json(403, { ok: false }); } catch { return json(403, { ok: false }); } }
  if (!/^application\/json\b/i.test(request.headers.get("Content-Type") || "")) return json(415, { ok: false });

  let raw;
  try { raw = await request.text(); } catch { return json(400, { ok: false }); }
  if (raw.length > 20_000) return json(413, { ok: false });
  let b; try { b = JSON.parse(raw); } catch { return json(400, { ok: false }); }
  if (!b || typeof b !== "object" || Array.isArray(b)) return json(400, { ok: false });

  if (b.website) return json(200, { ok: true });                    // honeypot filled in: pretend it worked, send nothing

  const d = { name: line(b.fname, 100), phone: line(b.user_number, 40), email: line(b.user_email, 200), postcode: line(b.user_postcode, 12),
    service: line(b.user_enquiry, 80), message: text(b.message, 4000), page: line(b.current_url, 300) };
  if (!d.name || !d.phone || !d.service || !d.message || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(d.email) || !d.postcode) return json(422, { ok: false, error: "Please fill in every field." });

  // Also drop it in the admin portal's Leads inbox (best effort: a portal outage must never lose the email below).
  await sendToPortal(env, { ...d, site: new URL(request.url).hostname });

  const to = String(env.ENQUIRY_TO || "").split(",").map((x) => x.trim()).filter(Boolean);
  if (!env.RESEND_API_KEY || !env.ENQUIRY_FROM || !to.length) { console.error("enquiry: RESEND_API_KEY, ENQUIRY_FROM or ENQUIRY_TO is not set"); return json(500, { ok: false }); }

  let pageHost = ""; try { const u = new URL(d.page); if (u.protocol === "https:") pageHost = u.href; } catch { /* ignore */ }
  const rows = [["Name", d.name], ["Phone", d.phone], ["Email", d.email], ["Postcode", d.postcode], ["Service", d.service], ["Page", pageHost]].filter(([, v]) => v);
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0B1B3A"><h2 style="margin:0 0 12px">New enquiry: ${esc(d.service)}</h2>` +
    `<table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#52607a;vertical-align:top">${k}</td><td><b>${esc(v)}</b></td></tr>`).join("")}</table>` +
    `<p style="margin:16px 0 4px;color:#52607a">Message</p><div style="white-space:pre-wrap;border-left:3px solid #FF6A1A;padding-left:12px">${esc(d.message)}</div></div>`;
  const plain = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nMessage:\n${d.message}\n`;

  let res;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.ENQUIRY_FROM, to, reply_to: d.email, subject: `New enquiry: ${d.service} (${d.postcode.toUpperCase()})`, html, text: plain }),
    });
  } catch (e) { console.error("enquiry: could not reach Resend"); return json(502, { ok: false }); }
  if (!res.ok) { console.error("enquiry: Resend refused it, status", res.status); return json(502, { ok: false }); }
  return json(200, { ok: true });
}

/** Server-to-server: put the enquiry in the portal's Leads. Needs PORTAL_URL and LEADS_SECRET; skipped if either is missing. */
async function sendToPortal(env, d) {
  if (!env.PORTAL_URL || !env.LEADS_SECRET) return;
  try {
    await fetch(new URL("/api/leads/intake", env.PORTAL_URL), {
      method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.LEADS_SECRET}` },
      body: JSON.stringify({ name: d.name, email: d.email, phone: d.phone, postcode: d.postcode, service: d.service, message: d.message, site: d.site }),
      signal: AbortSignal.timeout(4000),
    });
  } catch { console.error("enquiry: could not reach the portal (the email still goes out)"); }
}

export const onRequest = () => json(405, { ok: false });
