"use client";
import { useEffect, useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";
export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const station = params.get("station");
    const service = params.get("service");
    const message = document.getElementById(
      "message",
    ) as HTMLTextAreaElement | null;
    const interest = document.getElementById(
      "interest",
    ) as HTMLSelectElement | null;
    if (interest)
      interest.value = station
        ? "Charging station information"
        : "Home charger installation";
    if (message && (station || service))
      message.value = station
        ? `I would like to enquire about charging at ${station}. Please share the next steps.`
        : `I would like to enquire about ${service}. Please share the next steps.`;
  }, []);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim(),
      email = String(data.get("email") || "").trim(),
      phone = String(data.get("phone") || "").trim(),
      message = String(data.get("message") || "").trim();
    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Enter a valid email address.";
    if (phone && !/^\+?[\d\s()-]{10,16}$/.test(phone))
      next.phone = "Enter a valid phone number, or leave this blank.";
    if (message.length < 10)
      next.message = "Tell us a little more (at least 10 characters).";
    if (!data.get("consent"))
      next.consent = "Please agree to being contacted about this enquiry.";
    setErrors(next);
    if (Object.keys(next).length) {
      setTimeout(
        () => document.getElementById(Object.keys(next)[0])?.focus(),
        0,
      );
      return;
    }
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nInterest: ${data.get("interest")}\n\n${message}`;
    setDraft(
      `mailto:hello@ev.zedqhub.com?subject=${encodeURIComponent("ChargeHub enquiry: " + data.get("interest"))}&body=${encodeURIComponent(body)}`,
    );
    setReady(true);
  }
  return (
    <form
      noValidate
      onChange={() => setReady(false)}
      onSubmit={submit}
      className="enquiry-form"
    >
      <h2>Tell us what’s on your mind.</h2>
      <p>Prepare an email enquiry in a few simple steps.</p>
      <div className="form-grid">
        {[
          ["name", "Your name", "text", true],
          ["email", "Email address", "email", true],
          ["phone", "Phone number (optional)", "tel", false],
        ].map(([id, label, type, required]) => (
          <div className="field" key={String(id)}>
            <label htmlFor={String(id)}>{label}</label>
            <input
              id={String(id)}
              name={String(id)}
              type={String(type)}
              autoComplete={
                id === "name" ? "name" : id === "email" ? "email" : "tel"
              }
              required={Boolean(required)}
              aria-invalid={!!errors[String(id)]}
              aria-describedby={errors[String(id)] ? `${id}-error` : undefined}
            />
            {errors[String(id)] && (
              <span className="error" id={`${id}-error`}>
                {errors[String(id)]}
              </span>
            )}
          </div>
        ))}
        <div className="field">
          <label htmlFor="interest">I’m interested in</label>
          <select name="interest" id="interest">
            <option>Home charger installation</option>
            <option>Charging station information</option>
            <option>Charging support</option>
            <option>Something else</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">Your message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <span className="error" id="message-error">
            {errors.message}
          </span>
        )}
      </div>
      <label className="consent">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? "consent-error" : undefined}
        />
        I agree to be contacted by ChargeHub about this enquiry.
      </label>
      {errors.consent && (
        <span id="consent-error" className="error">
          {errors.consent}
        </span>
      )}
      <button className="button" type="submit">
        <Mail size={18} /> Prepare email enquiry
      </button>
      <p className="form-note">
        This form prepares an email on your device. Nothing is sent or stored on
        this website. The example mailbox must be confirmed by ChargeHub before
        use.
      </p>
      {ready && (
        <div className="form-success" role="status">
          <CheckCircle2 />
          <div>
            <h3>Your email draft is ready.</h3>
            <p>
              Open your email app, review the details, then send. Your enquiry
              has not been sent yet.
            </p>
            <a className="text-link" href={draft}>
              Open email app
            </a>
            <p>
              If no email app opens, copy your message and email
              hello@ev.zedqhub.com once the address is confirmed.
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
