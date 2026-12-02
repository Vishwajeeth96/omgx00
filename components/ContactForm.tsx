"use client";

import { useState } from "react";

const INDUSTRIES = [
  "Manufacturing",
  "Process / chemical",
  "Automotive",
  "Food & beverage",
  "Energy & utilities",
  "Other",
];

type Errors = Partial<Record<"name" | "email" | "company" | "message", string>>;

export default function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    company: "",
    industry: INDUSTRIES[0],
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function validate(v = values): Errors {
    const e: Errors = {};
    if (!v.name.trim()) e.name = "Tell us who we are speaking with.";
    if (!v.email.trim()) e.email = "An email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
      e.email = "That email address does not look complete.";
    if (!v.company.trim()) e.company = "Which site or company is this for?";
    if (v.message.trim().length < 20)
      e.message = "A little more detail helps us prepare — at least 20 characters.";
    return e;
  }

  function update<K extends keyof typeof values>(key: K, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (errors[key as keyof Errors]) {
      const e = validate(next);
      setErrors((prev) => ({ ...prev, [key]: e[key as keyof Errors] }));
    }
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const first = document.querySelector<HTMLElement>("[data-invalid='true'] input, [data-invalid='true'] textarea");
      first?.focus();
      return;
    }
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 1100);
  }

  if (status === "sent") {
    return (
      <div className="form-success card" role="status">
        <span className="tick">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12.5 10 17.5 19 7" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
        <h3 className="h3">Request received.</h3>
        <p className="body-muted" style={{ maxWidth: "42ch" }}>
          Thank you, {values.name.split(" ")[0]}. This demonstration form does not
          send email yet — the production endpoint is connected at deployment.
          Nothing has left your browser.
        </p>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => {
            setStatus("idle");
            setValues({
              name: "",
              email: "",
              company: "",
              industry: INDUSTRIES[0],
              message: "",
            });
          }}
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Request an operations audit">
      <div className="form-grid">
        <div className="field" data-invalid={!!errors.name}>
          <label htmlFor="cf-name">
            Name <span className="req">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
            placeholder="Priya Raman"
          />
          {errors.name && (
            <span className="err" id="err-name">
              {errors.name}
            </span>
          )}
        </div>

        <div className="field" data-invalid={!!errors.email}>
          <label htmlFor="cf-email">
            Work email <span className="req">*</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
            placeholder="priya@company.com"
          />
          {errors.email && (
            <span className="err" id="err-email">
              {errors.email}
            </span>
          )}
        </div>

        <div className="field" data-invalid={!!errors.company}>
          <label htmlFor="cf-company">
            Company / site <span className="req">*</span>
          </label>
          <input
            id="cf-company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "err-company" : undefined}
            placeholder="Plant 2, Coimbatore"
          />
          {errors.company && (
            <span className="err" id="err-company">
              {errors.company}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="cf-industry">Industry</label>
          <select
            id="cf-industry"
            name="industry"
            value={values.industry}
            onChange={(e) => update("industry", e.target.value)}
          >
            {INDUSTRIES.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>

        <div
          className="field field--full"
          data-invalid={!!errors.message}
        >
          <label htmlFor="cf-message">
            Where does the operation hurt? <span className="req">*</span>
          </label>
          <textarea
            id="cf-message"
            name="message"
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "err-message" : "hint-message"}
            placeholder="Two lines missing their output target, unplanned downtime on the main press, and scrap we cannot trace to a cause."
          />
          {errors.message ? (
            <span className="err" id="err-message">
              {errors.message}
            </span>
          ) : (
            <span className="err" id="hint-message" style={{ color: "var(--muted)" }}>
              {values.message.trim().length}/20 characters minimum
            </span>
          )}
        </div>
      </div>

      <div className="form-foot">
        <p className="form-note">
          We reply to audit requests within two working days. No marketing list,
          no reselling of your site data.
        </p>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={status === "sending"}
        >
          {status === "sending" ? (
            <>
              <span className="spinner" aria-hidden="true" /> Sending
            </>
          ) : (
            <>
              Request the audit
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
