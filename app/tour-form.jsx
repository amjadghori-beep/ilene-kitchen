"use client";
import { useRef, useState } from "react";
import { trackEvent } from "./analytics";

const types = [
  "Food truck / mobile vendor", "Catering / personal chef", "Bakery",
  "Meal preparation", "Packaged food production", "Beverage production",
  "New food business / startup", "Other",
];

export default function TourForm({ endpoint }) {
  const configured = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+\/?$/.test(endpoint || "");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const started = useRef(false);
  const pending = useRef(false);

  function markStarted() {
    if (!started.current) {
      started.current = true;
      trackEvent("tour_form_start");
    }
  }

  async function submit(event) {
    event.preventDefault();
    if (pending.current || !configured) return;
    const form = event.currentTarget;
    pending.current = true;
    setStatus("sending");
    setError("");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data || data.error || (Array.isArray(data.errors) && data.errors.length > 0) || (data.ok !== true && typeof data.next !== "string")) {
        throw new Error("Submission not confirmed");
      }
      setStatus("success");
      trackEvent("generate_lead");
      form.reset();
      started.current = false;
    } catch {
      setStatus("error");
      setError("We couldn't confirm that your request was received. Your details are still here. Please try again, or call 908-262-2040 to arrange a tour.");
    } finally {
      clearTimeout(timeout);
      pending.current = false;
    }
  }

  if (!configured) return (
    <div className="form-fallback" role="status">
      <h3>Arrange your kitchen tour</h3>
      <p>Online requests are temporarily unavailable. Please call us to schedule your visit.</p>
      <a href="tel:9082622040" className="button primary" data-track="phone_click">Call 908-262-2040</a>
    </div>
  );

  if (status === "success") return (
    <div className="form-success" role="status" aria-live="polite">
      <span className="success-check" aria-hidden="true">✓</span>
      <h3>Tour request received!</h3>
      <p>Thank you for your interest in Ilene Kitchen. We will contact you to coordinate your visit. Your tour is not scheduled until we confirm a time.</p>
      <button type="button" className="button secondary" onClick={() => setStatus("idle")}>Send another inquiry</button>
    </div>
  );

  return (
    <form action={endpoint} method="POST" className="tour-form" onSubmit={submit} onChange={markStarted}>
      <div className="form-fields">
        <div className="field">
          <label htmlFor="tour-name">Full name <span>*</span></label>
          <input id="tour-name" name="full_name" autoComplete="name" maxLength={120} required placeholder="Your name" />
        </div>
        <div className="field">
          <label htmlFor="tour-email">Email address <span>*</span></label>
          <input id="tour-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="tour-phone">Phone number <small>(optional)</small></label>
          <input id="tour-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="(555) 123-4567" />
        </div>
        <div className="field">
          <label htmlFor="tour-type">Business type <span>*</span></label>
          <select id="tour-type" name="business_type" required defaultValue="">
            <option value="" disabled>Select business type</option>
            {types.map(type => <option key={type} value={type}>{type}</option>)}
          </select>
        </div>
        <div className="field full-width">
          <label htmlFor="tour-details">Anything else? <small>(optional)</small></label>
          <textarea id="tour-details" name="details" maxLength={2000} rows={4} placeholder="Preferred tour times, equipment or storage needs, business name..." />
        </div>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label>Leave this field empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="form-note">* Required. We use your details to respond to your inquiry. Requests are processed through Formspree. Please do not share payment or confidential information.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button primary submit-button" type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
        {status === "sending" ? "Sending your request…" : "Request My Kitchen Tour"}
      </button>
      <p className="form-note centered">No rental commitment. We will coordinate a tour with you.</p>
    </form>
  );
}
