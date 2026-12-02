import type { Metadata } from "next";
import Link from "next/link";
import Masthead from "@/components/Masthead";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "About",
  description:
    "OMGX AI is an applied AI and industrial engineering company. We assess operations before we automate them, and we stay accountable for the result.",
};

const VALUES = [
  {
    n: "01",
    t: "Diagnosis before technology",
    d: "No solution is proposed before the constraint is understood. It is the cheapest discipline available to a plant and the one most often skipped.",
  },
  {
    n: "02",
    t: "One team, whole system",
    d: "Control engineers, AI practitioners and hardware designers work on the same model. Hand-offs between disciplines are where systems fail.",
  },
  {
    n: "03",
    t: "The floor is the specification",
    d: "An operator's five-minute complaint often contains more truth than a month of reporting. We design for the shift that runs at 03:00.",
  },
  {
    n: "04",
    t: "Measured, not asserted",
    d: "If an outcome cannot be compared to a baseline, it is not finished. Validation is part of the engineering, not a sales claim.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Masthead
        eyebrow="About OMGX AI"
        title="Think beyond. Engineer what's next."
        lead="OMGX AI is an applied AI and industrial engineering company. We exist for the gap between what a plant's data could tell it and what its systems actually do with that data."
        meta={["Applied research", "Production systems", "Deployment partnership"]}
      />

      <section className="section section--tight">
        <div className="wrap">
          <div className="split" style={{ alignItems: "start" }}>
            <Reveal>
              <div>
                <span className="eyebrow">Why this company exists</span>
                <h2 className="h2" style={{ marginTop: 16, maxWidth: "16ch" }}>
                  Most industrial AI fails before the model is built.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div style={{ display: "grid", gap: 18 }}>
                <p style={{ fontSize: 15, color: "var(--text-soft)", lineHeight: 1.7 }}>
                  It fails because the problem was never defined operationally,
                  because the data did not exist in a usable form, or because the
                  system was designed without the people who would run it. The
                  model is rarely the hard part.
                </p>
                <p style={{ fontSize: 15, color: "var(--text-soft)", lineHeight: 1.7 }}>
                  OMGX AI was built around that observation. Every engagement
                  starts with an engineering assessment of the operation. Only
                  then do we design the system — and only where the diagnosis
                  justifies it.
                </p>
                <p style={{ fontSize: 15, color: "var(--text-soft)", lineHeight: 1.7 }}>
                  We work as a deployment partner rather than a vendor: the
                  system is handed over documented, and accountability for the
                  result is ours until it is validated against the baseline.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section stage-dark band-blue">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">Operating principles</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  How we work, in four statements.
                </h2>
              </div>
              <p className="lead">
                These govern what we accept, how we design, and when we call a
                system finished.
              </p>
            </div>
          </Reveal>

          <div className="spec-grid">
            {VALUES.map((v, i) => (
              <Reveal key={v.n} delay={i * 60}>
                <div
                  className="glass-dark"
                  style={{ padding: 24, height: "100%", display: "flex", flexDirection: "column" }}
                >
                  <span
                    className="mono"
                    style={{ color: "#8fb0ff", letterSpacing: "0.12em", fontSize: 10 }}
                  >
                    {v.n}
                  </span>
                  <h3 style={{ marginTop: "auto", paddingTop: 28, fontSize: "var(--fs-base)" }}>
                    {v.t}
                  </h3>
                  <p style={{ marginTop: 8, fontSize: 13, lineHeight: 1.6 }}>{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split" style={{ alignItems: "center" }}>
            <Reveal>
              <div>
                <span className="eyebrow">The team</span>
                <h2 className="h2" style={{ marginTop: 16, maxWidth: "15ch" }}>
                  Engineers who have stood on the floor.
                </h2>
                <p className="lead" style={{ marginTop: 20 }}>
                  Control engineers, applied AI practitioners, embedded designers
                  and immersive developers — working from the same architecture
                  and the same acceptance criteria.
                </p>
                <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
                  <Link href="/engineering" className="btn btn--ghost btn--sm">
                    Our method
                  </Link>
                  <Link href="/projects" className="btn btn--ghost btn--sm">
                    Delivery record
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div
                className="card"
                style={{ display: "grid", gap: 20, padding: "clamp(24px,4vw,36px)" }}
              >
                <div>
                  <div className="kicker">Applied research</div>
                  <p style={{ marginTop: 6, fontSize: 14, color: "var(--text-soft)" }}>
                    Industrial AI, simulation and human-machine interfaces.
                  </p>
                </div>
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: 20 }}>
                  <div className="kicker">Production systems</div>
                  <p style={{ marginTop: 6, fontSize: 14, color: "var(--text-soft)" }}>
                    Control, integration, data infrastructure and monitoring.
                  </p>
                </div>
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: 20 }}>
                  <div className="kicker">Deployment partnership</div>
                  <p style={{ marginTop: 6, fontSize: 14, color: "var(--text-soft)" }}>
                    Rollout planning, operator training, validation and handover.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="stat-band" style={{ marginTop: 64 }}>
            <div>
              <strong className="tnum">6</strong>
              <span>Markets with engineering experience</span>
            </div>
            <div>
              <strong className="tnum">7</strong>
              <span>Delivery programmes with Bona fide Digital Services</span>
            </div>
            <div>
              <strong className="tnum">9</strong>
              <span>Engineering stages from finding to validation</span>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="A serious conversation, not a demo."
        body="Bring a real operational problem. We will tell you honestly whether an audit is the right next step — and say so if it is not."
        primary={{ href: "/contact", label: "Talk to us" }}
        secondary={{ href: "/audit", label: "The 21-day audit" }}
      />
    </>
  );
}
