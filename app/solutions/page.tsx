import type { Metadata } from "next";
import Link from "next/link";
import Masthead from "@/components/Masthead";
import Reveal from "@/components/Reveal";
import ProjectArt from "@/components/ProjectArt";
import CTABand from "@/components/CTABand";
import FourDisciplines from "@/components/FourDisciplines";
import { VERTICALS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Industrial automation, applied AI, immersive digital twins and embedded hardware — engineered as one system for real production environments.",
};

const DETAIL: Record<
  string,
  { problem: string; outcome: string; deliverables: string[]; fit: string }
> = {
  "01": {
    problem:
      "The plant generates data, but the questions that matter — which asset will fail, which batch will scrap — remain unanswered.",
    outcome:
      "Models built on the plant's own history, deployed where they inform a decision, with an accuracy floor agreed before the build.",
    deliverables: [
      "Feature and data audit",
      "Model development",
      "Deployment and drift monitoring",
      "Operator-facing recommendations",
    ],
    fit: "Failure-risk scoring, quality inference, energy forecasting, parameter optimisation.",
  },
  "02": {
    problem:
      "A line runs on control hardware installed years ago, with no visibility between the machine and the shift report.",
    outcome:
      "Machine state, cycle data and faults become observable in real time, without replacing working control hardware.",
    deliverables: [
      "I/O and protocol assessment",
      "PLC / SCADA integration",
      "Robotic cell integration",
      "Operator-facing screens",
    ],
    fit: "Retrofit and brownfield upgrades, new line commissioning, robotic cells, legacy migration.",
  },
  "03": {
    problem:
      "Operational state lives in spreadsheets and SCADA screens that only the most experienced operators can read.",
    outcome:
      "A spatial, live model of the plant that makes equipment state, flow and bottlenecks legible to anyone on the floor.",
    deliverables: [
      "Digital twin model",
      "Telemetry mapping",
      "Spatial operational interface",
      "Training and simulation scenes",
    ],
    fit: "Operational visibility, training simulation, remote support, planning scenarios.",
  },
  "04": {
    problem:
      "The sensing needed for a measurement does not exist as an off-the-shelf product that survives the environment.",
    outcome:
      "Custom sensor nodes and edge devices designed for the temperature, vibration and service access of the actual site.",
    deliverables: [
      "Electronics design",
      "Firmware development",
      "Enclosure and mounting",
      "Field validation",
    ],
    fit: "Custom sensing, edge inference, retrofit instrumentation, prototype to production.",
  },
};

export default function SolutionsPage() {
  return (
    <>
      <Masthead
        eyebrow="Solutions"
        title="Four capabilities, engineered as one system."
        lead="We do not sell a platform and fit the plant to it. The solution is assembled from control engineering, applied AI, immersive interfaces and custom hardware — whatever the diagnosis actually requires."
        meta={["Industrial automation", "Applied AI", "Digital twins", "Embedded hardware"]}
      />

      <FourDisciplines />

      <section className="section section--tight">
        <div className="wrap">
          {VERTICALS.map((v, i) => {
            const d = DETAIL[v.n];
            return (
              <Reveal key={v.n} delay={40}>
                <article
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(0,0.9fr) minmax(0,1.1fr)",
                    gap: "clamp(24px,4vw,64px)",
                    paddingBlock: "clamp(32px,5vw,56px)",
                    borderTop: "1px solid var(--border-strong)",
                    alignItems: "start",
                  }}
                  className="solution-row"
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 12,
                        marginBottom: 14,
                      }}
                    >
                      <span
                        className="mono"
                        style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
                      >
                        {v.n}
                      </span>
                      <span className="kicker">Vertical</span>
                    </div>
                    <h2 className="h2" style={{ fontSize: "var(--fs-xl)", maxWidth: "18ch" }}>
                      {v.title}
                    </h2>
                    <div className="vertical-art" aria-hidden="true">
                      <ProjectArt kind={v.art} />
                    </div>
                    <p className="lead" style={{ marginTop: 16, fontSize: 15 }}>
                      {v.body}
                    </p>
                    <div className="caps" style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 20 }}>
                      {v.caps.map((c) => (
                        <span className="chip" key={c}>
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="card"
                    style={{ padding: "clamp(20px,3vw,28px)", background: "rgba(255,255,255,0.72)" }}
                  >
                    <div style={{ display: "grid", gap: 18 }}>
                      <div>
                        <div className="kicker" style={{ color: "var(--signal)" }}>
                          The situation
                        </div>
                        <p style={{ marginTop: 6, fontSize: 14, color: "var(--text-soft)", lineHeight: 1.6 }}>
                          {d.problem}
                        </p>
                      </div>
                      <div>
                        <div className="kicker" style={{ color: "var(--accent)" }}>
                          The engineered outcome
                        </div>
                        <p style={{ marginTop: 6, fontSize: 14, color: "var(--text-soft)", lineHeight: 1.6 }}>
                          {d.outcome}
                        </p>
                      </div>
                      <div>
                        <div className="kicker">Typical deliverables</div>
                        <ul style={{ marginTop: 8, display: "grid", gap: 8 }}>
                          {d.deliverables.map((x) => (
                            <li
                              key={x}
                              style={{
                                fontSize: 13,
                                display: "flex",
                                gap: 10,
                                color: "var(--text)",
                              }}
                            >
                              <span
                                aria-hidden="true"
                                style={{ width: 5, height: 5, background: "var(--accent)", marginTop: 7, flexShrink: 0 }}
                              />
                              {x}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div
                        style={{
                          paddingTop: 14,
                          borderTop: "1px solid var(--border)",
                          fontSize: 12,
                          color: "var(--muted)",
                          lineHeight: 1.55,
                        }}
                      >
                        <strong style={{ color: "var(--text)", fontWeight: 600 }}>
                          Fits:{" "}
                        </strong>
                        {d.fit}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section stage-dark">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">Combined</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  Most real problems need more than one vertical.
                </h2>
              </div>
              <p className="lead">
                Three patterns we see repeatedly, and how the capabilities stack
                to resolve them.
              </p>
            </div>
          </Reveal>

          <div className="spec-grid">
            {[
              {
                t: "Predict a failure before the shift does",
                d: "Sensor layer retrofit → historian integration → failure-risk model → operator alert on the HMI.",
                c: "Automation + Embedded + AI",
              },
              {
                t: "Make a brownfield line legible",
                d: "PLC data extraction → telemetry mapping → 3D twin → live state on a floor-mounted display.",
                c: "Automation + Digital twin",
              },
              {
                t: "Close a quality loop",
                d: "In-process vision → defect classification → parameter correlation → feed-forward control action.",
                c: "AI + Automation",
              },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 70}>
                <div className="glass-dark" style={{ padding: 24, height: "100%" }}>
                  <span
                    className="mono"
                    style={{ color: "#8fb0ff", fontSize: 10, letterSpacing: "0.12em" }}
                  >
                    {x.c.toUpperCase()}
                  </span>
                  <h3 style={{ marginTop: 12, fontSize: "var(--fs-lg)" }}>{x.t}</h3>
                  <p style={{ marginTop: 8, fontSize: 13, lineHeight: 1.6 }}>{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap-narrow" style={{ textAlign: "center" }}>
          <Reveal>
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Sequence
            </span>
            <h2 className="h2" style={{ marginTop: 16 }}>
              Technology is chosen last.
            </h2>
            <p className="lead" style={{ margin: "20px auto 0", textAlign: "left" }}>
              The diagnosis determines the architecture; the architecture
              determines the components. Starting from a preferred product is how
              plants end up with automation that does not address the constraint.
            </p>
            <div
              style={{
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap",
                marginTop: 28,
              }}
            >
              <Link href="/audit" className="btn btn--ghost">
                Start with the audit
              </Link>
              <Link href="/engineering" className="btn btn--primary">
                How we engineer
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Tell us the constraint. We will tell you what it needs."
        body="Bring the line, the loss and the existing controls. A 30-minute conversation usually reveals whether an audit is the right next step."
        primary={{ href: "/contact", label: "Talk to an engineer" }}
        secondary={{ href: "/projects", label: "See delivered work" }}
      />
    </>
  );
}
