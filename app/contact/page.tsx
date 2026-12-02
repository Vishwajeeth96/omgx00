import type { Metadata } from "next";
import Masthead from "@/components/Masthead";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a 21-day operations audit or a technical conversation with an OMGX AI engineer.",
};

const STEPS = [
  {
    n: "01",
    t: "We read the brief",
    d: "An engineer reviews what you send, not a sales team. Requests are answered within two working days.",
  },
  {
    n: "02",
    t: "A scoping conversation",
    d: "30 minutes on the operation, the losses and what systems already exist on the floor.",
  },
  {
    n: "03",
    t: "A written scope",
    d: "Either an audit proposal with dates and access requirements, or a direct engineering route if the problem is already well defined.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Masthead
        eyebrow="Contact"
        title="Tell us where it hurts."
        lead="Describe the operation and the loss in plain terms. If we are the right team for it, the next step is a scoping conversation — not a pitch deck."
        meta={["Response within 2 working days", "Engineer-reviewed", "No sales sequence"]}
      />

      <section className="section section--tight">
        <div className="wrap">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0,1.35fr) minmax(0,0.75fr)",
              gap: "clamp(24px,4vw,56px)",
              alignItems: "start",
            }}
            className="contact-grid"
          >
            <Reveal>
              <div className="card" style={{ padding: "clamp(20px,3.2vw,40px)" }}>
                <h2 className="h3" style={{ marginBottom: 6 }}>
                  Start with the audit.
                </h2>
                <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 24 }}>
                  Fields marked <span style={{ color: "var(--signal)" }}>*</span> are required.
                </p>
                <ContactForm />
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div style={{ display: "grid", gap: 24 }}>
                <div>
                  <span className="eyebrow">What happens next</span>
                  <ol style={{ marginTop: 20, display: "grid", gap: 0 }}>
                    {STEPS.map((s) => (
                      <li
                        key={s.n}
                        style={{
                          paddingBottom: 20,
                          marginBottom: 20,
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        <div style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
                          <span
                            className="mono"
                            style={{ color: "var(--accent)", fontSize: 10 }}
                          >
                            {s.n}
                          </span>
                          <h3 style={{ fontSize: "var(--fs-base)" }}>{s.t}</h3>
                        </div>
                        <p
                          style={{
                            marginTop: 6,
                            marginLeft: 26,
                            fontSize: 13,
                            color: "var(--muted)",
                            lineHeight: 1.6,
                          }}
                        >
                          {s.d}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="glass" style={{ padding: 20 }}>
                  <div className="kicker" style={{ color: "var(--signal)" }}>
                    Bring these if you have them
                  </div>
                  <ul style={{ marginTop: 12, display: "grid", gap: 8 }}>
                    {[
                      "Line layout or floor plan",
                      "OEE / downtime figures, if recorded",
                      "List of control systems (PLC / SCADA)",
                      "The one problem you would fix first",
                    ].map((x) => (
                      <li
                        key={x}
                        style={{ fontSize: 13, display: "flex", gap: 10, color: "var(--text-soft)" }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: 5,
                            height: 5,
                            background: "var(--accent)",
                            marginTop: 7,
                            flexShrink: 0,
                          }}
                        />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>

                <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.6 }}>
                  Prefer to start broader? The{" "}
                  <span style={{ color: "var(--text)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                    audit page
                  </span>{" "}
                  explains scope, phases and deliverables in full.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div
            className="glass"
            style={{
              padding: "clamp(24px,4vw,40px)",
              display: "flex",
              gap: 24,
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h2 className="h3" style={{ fontSize: "var(--fs-lg)" }}>
                Already know the system you need?
              </h2>
              <p style={{ marginTop: 8, fontSize: 14, color: "var(--muted)", maxWidth: "60ch" }}>
                If the constraint and the architecture are defined, we can scope a
                direct engineering engagement without the audit phase.
              </p>
            </div>
            <span className="chip" style={{ fontSize: 11 }}>
              Audit or direct · your call
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
