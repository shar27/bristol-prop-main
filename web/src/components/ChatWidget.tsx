import { useEffect, useRef, useState } from "react";
import { PHONE } from "../content";

interface Msg { role: "user" | "assistant"; content: string }
const HELLO: Msg = { role: "assistant", content: "Hi, I'm the Bristol Property Maintenance assistant (an AI). I can answer questions about our inspection reports and repairs, or take your details so the team can send a free quote. What can I help with?" };

/** A small chat helper on the home page. Rendered only in the browser, so the prerendered HTML is unaffected. */
export function ChatWidget() {
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([HELLO]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { fetch("/api/chat").then((r) => r.json()).then((j) => setEnabled(j.enabled === true)).catch(() => {}); }, []);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [msgs, busy]);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  if (!enabled) return null;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t || busy) return;
    const next = [...msgs, { role: "user" as const, content: t }];
    setMsgs(next); setText(""); setBusy(true);
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(1) }) });
      const j = await r.json().catch(() => ({}));
      setMsgs([...next, { role: "assistant", content: j.reply || `Sorry, something went wrong. Please call us on ${PHONE}.` }]);
      if (j.saved) setDone(true);
    } catch {
      setMsgs([...next, { role: "assistant", content: `Sorry, I couldn't connect. Please call us on ${PHONE}.` }]);
    } finally { setBusy(false); }
  };

  return (
    <div className="chat">
      {open && (
        <section className="chat-panel" role="dialog" aria-label="Chat with us" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
          <header><b>Chat with us</b><button type="button" onClick={() => setOpen(false)} aria-label="Close chat">×</button></header>
          <div className="chat-log" ref={log} role="log" aria-live="polite">
            {msgs.map((m, i) => <p key={i} className={m.role}>{m.content}</p>)}
            {busy && <p className="assistant typing" aria-label="Typing">…</p>}
            {done && <p className="note">Your details have been passed to the team.</p>}
          </div>
          <form onSubmit={send}>
            <label className="sr-only" htmlFor="chat-in">Your message</label>
            <input id="chat-in" ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={500} placeholder="Type your message…" autoComplete="off" />
            <button type="submit" disabled={busy || !text.trim()}>Send</button>
          </form>
          <small>AI assistant. Don't share passwords or card details. Prefer to talk? <a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a></small>
        </section>
      )}
      <button type="button" className="chat-fab" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close chat" : "Chat with us"}</button>
    </div>
  );
}
