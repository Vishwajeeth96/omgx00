import type { Metadata } from "next";
import Link from "next/link";
import Masthead from "@/components/Masthead";
import NineStages from "@/components/NineStages";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Engineering",
  description:
    "A nine-stage method that treats hardware, software, control and AI as one system — designed, integrated, tested and validated in the plant.",
};

const PRINCIPLES = [
  {
    n: "01",
    t: "Design against the environment",
    d: "Temperature, vibration, dust, shift patterns and service access are design inputs. A system that only works in a lab is not a system.",
  },
  {
    n: "02",
    t: "Interfaces before components",
    d: "Protocols, I/O, data contracts and responsibility boundaries are agreed before hardware is ordered or code is written.",
  },
  {
    n: "03",
    t: "No integration surprises at commissioning",
    d: "Legacy interfaces are tested early. The worst place to discover a protocol mismatch is during a production window.",
  },
  {
    n: "04",
    t: "Measurable acceptance",
    d: "Every stage has a defined output and every deployment has a baseline. Acceptance is a comparison, not an opinion.",
  },
];

const LAYERS = [
  {
    name: "Enterprise",
    items: "MES · ERP · planning",
    color: "#e9eef7",
    desc: "Where the plant connects to the business: schedules, orders, quality records.",
  },
  {
    name: "Application",
    items: "Dashboards · models · twins",
    color: "#dde7f8",
    desc: "The layer people use: operational views, AI services, simulation.",
  },
  {
    name: "Data",
    items: "Historian · streams · storage",
    color: "#cfdcf4",
    desc: "Time-series history, event logs and the contracts that keep them consistent.",
  },
  {
    name: "Control",
    items: "PLC · SCADA · motion",
    color: "#bccfeF",
    desc: "Deterministic machine control, interlocks and safety-relevant logic.",
  },
  {
    name: "Field",
    items: "Sensors · drives · I/O",
    color: "#a8bfe8",
    desc: "The physical plant: what is measured, actuated and observed.",
  },
];

export default function EngineeringPage() {
  return (
    <>
      <Masthead
        eyebrow="Engineering"
        title="Engineering before automation."
        lead="Automation applied to an undiagnosed process makes the wrong behaviour faster. Our method fixes the order of work: find the constraint, design the system, integrate it carefully, then prove it."
        meta={["9 stages", "Hardware + software", "FAT / SAT", "Baseline validation"]}
      />

      <section className="section section--tight">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">The method</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  Nine stages. Each one produces something real.
                </h2>
              </div>
              <p className="lead">
                Select a stage to see what it involves and what it hands to the
                next one.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <NineStages />
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-deep)" }}>
        <div className="wrap">
          <div className="split" style={{ alignItems: "start" }}>
            <Reveal>
              <div>
                <span className="eyebrow">System view</span>
                <h2 className="h2" style={{ marginTop: 16, maxWidth: "15ch" }}>
                  Hardware and software are one system, not two projects.
                </h2>
                <p className="lead" style={{ marginTop: 20 }}>
                  A sensor without a data contract is noise. A model without a
                  control action is a report. We design the stack from the field
                  up so that each layer has a defined responsibility and a tested
                  interface.
                </p>
                <p
                  style={{ marginTop: 16, fontSize: 14, color: "var(--muted)", maxWidth: "55ch" }}
                >
                  Where an existing layer works, we keep it. Replacing functioning
                  control hardware is rarely the cheapest route to the outcome.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div
                style={{
                  display: "grid",
                  gap: 8,
                  transform: "perspective(900px) rotateX(6deg)",
                  transformOrigin: "top",
                }}
                aria-label="System architecture layers"
              >
                {LAYERS.map((l, i) => (
                  <div
                    key={l.name}
                    style={{
                      background: l.color,
                      border: "1px solid rgba(11,14,20,0.12)",
                      borderRadius: "var(--r1)",
                      padding: "16px 18px",
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 16,
                      alignItems: "baseline",
                      marginInline: i * 8,
                      boxShadow: "0 12px 24px -22px rgba(11,14,20,0.6)",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                          fontSize: 14,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {l.name}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-soft)", marginTop: 2 }}>
                        {l.desc}
                      </div>
                    </div>
                    <span
                      className="mono"
                      style={{
                        fontSize: 9,
                        letterSpacing: "0.08em",
                        color: "var(--text-soft)",
                        textAlign: "right",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {l.items}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">Principles</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  Four rules that hold across every engagement.
                </h2>
              </div>
              <p className="lead">
                They are not aspirational. Each one exists because its absence has
                cost a plant a production window.
              </p>
            </div>
          </Reveal>

          <div className="spec-grid">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={i * 70}>
                <div className="card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                  <span className="mono" style={{ color: "var(--accent)", letterSpacing: "0.12em" }}>
                    {p.n}
                  </span>
                  <h3 style={{ marginTop: "auto", paddingTop: 24, fontSize: "var(--fs-base)" }}>
                    {p.t}
                  </h3>
                  <p style={{ marginTop: 8, fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>
                    {p.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight stage-dark band-blue">
        <div className="wrap">
          <div className="split" style={{ alignItems: "start" }}>
            <Reveal>
              <div>
                <span className="eyebrow">Integration</span>
                <h2 className="h2" style={{ marginTop: 16, maxWidth: "16ch" }}>
                  Production does not stop for our installation.
                </h2>
                <p className="lead" style={{ marginTop: 20 }}>
                  Integration is planned around production windows, with a
                  fallback path and operator training before cutover. The moment
                  of switchover is a scheduled decision, not a revelation.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="rail">
                {[
                  {
                    t: "Interface audit on the live plant",
                    d: "Existing protocols, I/O, interlocks and data sources are tested before new hardware is ordered.",
                  },
                  {
                    t: "Off-line build and factory testing",
                    d: "Control logic, application code and models are verified against recorded data before any site visit.",
                  },
                  {
                    t: "Staged cutover with fallback",
                    d: "Each subsystem is brought live in sequence, with a documented path back to the prior state.",
                  },
                  {
                    t: "Validation against baseline",
                    d: "Performance is compared with the pre-deployment baseline, on the same metric, over a comparable window.",
                  },
                ].map((x, i) => (
                  <div className="rail-item" key={x.t}>
                    <span className="n">0{i + 1}</span>
                    <div>
                      <h3>{x.t}</h3>
                      <p>{x.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="stat-band">
            <div>
              <strong>FAT</strong>
              <span>Factory acceptance against written criteria before site</span>
            </div>
            <div>
              <strong>SAT</strong>
              <span>Site acceptance including failure and recovery behaviour</span>
            </div>
            <div>
              <strong>Baseline</strong>
              <span>Post-deployment comparison on the metric that justified the work</span>
            </div>
          </div>
          <Reveal>
            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                marginTop: 40,
              }}
            >
              <p style={{ maxWidth: "56ch", fontSize: 14, color: "var(--muted)" }}>
                Engineering documentation, drawings, test records and handover
                material are part of the deliverable — not an afterthought.
              </p>
              <Link href="/technologies" className="link-arrow">
                The technology stack
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Bring us the system, not just the symptom."
        body="A short technical conversation about your floor, controls and data is usually enough to scope whether an audit or a direct engineering engagement is the right entry point."
        primary={{ href: "/contact", label: "Talk to an engineer" }}
        secondary={{ href: "/solutions", label: "Explore solutions" }}
      />
    </>
  );
}
