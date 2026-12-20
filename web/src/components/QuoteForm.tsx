import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { SERVICE_OPTS } from "../content";

interface QuoteFormProps {
  idp: string;
  title?: string;
  sub?: string;
  btn?: string;
  pre?: string;
  more?: string;
}

export function QuoteForm({
  idp,
  title = "Get your free quote",
  sub = "Tell us what you need. We’ll reply the same day.",
  btn = "Request my free quote",
  pre,
  more = "Tell us a bit more",
}: QuoteFormProps) {
  const navigate = useNavigate();
  const urlField = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  useEffect(() => {
    if (urlField.current) urlField.current.value = location.href;
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (data.website) return; // honeypot: bots fill it, people never see it
    delete data.website;
    data.subject = "Quote request — " + (data.user_enquiry || "general");
    setStatus("sending");
    try {
      const r = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok) throw new Error(String(r.status));
      navigate("/thank-you");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} autoComplete="on">
      <h2>{title}</h2>
      <p className="sub">{sub}</p>
      <div className="row two">
        <div className="field">
          <label htmlFor={`${idp}-n`}>Your name</label>
          <input id={`${idp}-n`} name="fname" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor={`${idp}-p`}>Phone</label>
          <input id={`${idp}-p`} name="user_number" type="tel" required autoComplete="tel" />
        </div>
      </div>
      <div className="row two">
        <div className="field">
          <label htmlFor={`${idp}-e`}>Email</label>
          <input id={`${idp}-e`} name="user_email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor={`${idp}-pc`}>Postcode</label>
          <input id={`${idp}-pc`} name="user_postcode" required autoComplete="postal-code" />
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${idp}-s`}>What do you need?</label>
        <select id={`${idp}-s`} name="user_enquiry" required defaultValue={pre ?? ""}>
          <option value="" disabled>
            Choose a service
          </option>
          {SERVICE_OPTS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={`${idp}-m`}>{more}</label>
        <textarea id={`${idp}-m`} name="message" required />
      </div>
      <input type="hidden" name="user_photos" value="Will send photos on request" />
      <input type="hidden" name="current_url" ref={urlField} />
      <div className="hp" inert>
        <label>
          Leave blank
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="btn btn-primary btn-block" type="submit" disabled={status === "sending"}>
        {btn}
      </button>
      <p className={status === "error" ? "form-msg err" : "form-msg"} role="status" aria-live="polite">
        {status === "sending" && "Sending…"}
        {status === "error" && "That didn’t send. Call 0333 360 6113 or email us instead."}
      </p>
      <p className="privacy-note">
        We only use your details to reply to your enquiry. See our <Link to="/privacy">privacy policy</Link>.
      </p>
    </form>
  );
}
