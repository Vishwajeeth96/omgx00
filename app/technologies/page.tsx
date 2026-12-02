import type { Metadata } from "next";
import Link from "next/link";
import Masthead from "@/components/Masthead";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/Accordion";
import GlobeStage from "@/components/GlobeStage";
import HeritageGlobe from "@/components/HeritageGlobe";
import CTABand from "@/components/CTABand";
import { STACK, TECH_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Control, data, AI, application, immersive and edge stacks — chosen after the architecture, not before it. Engineering experience across six countries.",
};

export default function TechnologiesPage() {
  return (
    <>
      <Masthead
        eyebrow="Technologies"
        title="The stack follows the architecture."
        lead="These are the tools we use most, not a catalogue we sell. The diagnosis determines the architecture; the architecture determines the components — including the ones already installed in your plant."
        meta={["6 stack layers", "Vendor-neutral", "Legacy integration", "6 markets"]}
      />

      <section className="section section--tight">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">Stack</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  Depth where it matters, interoperability everywhere else.
                </h2>
              </div>
              <p className="lead">
                We maintain real depth in control and industrial data, and use the
                open standards that let those layers talk to modern AI and web
                applications without a translation tax.
              </p>
            </div>
          </Reveal>

          <div className="spec-grid">
            {STACK.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <div className="tech-cat">
                  <h3>
                    <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </h3>
                  <div className="tag-row">
                    {s.items.map((x) => (
                      <span className="chip" key={x}>
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div
              style={{
                marginTop: 40,
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: 24,
                paddingTop: 32,
                borderTop: "1px solid var(--border-strong)",
              }}
              className="spec-grid"
            >
              {[
                {
                  t: "Standards first",
                  d: "OPC UA, MQTT and Modbus before proprietary bridges — so the plant is not locked to a single integrator.",
                },
                {
                  t: "Run where the work is",
                  d: "Edge inference at the machine where latency matters; cloud where history and model training matter.",
                },
                {
                  t: "Maintainable by your team",
                  d: "Documented, conventional code and configuration. Handover includes the knowledge to operate it.",
                },
              ].map((x) => (
                <div key={x.t}>
                  <h3 style={{ fontSize: "var(--fs-base)", marginBottom: 6 }}>{x.t}</h3>
                  <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>{x.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section stage-dark band-blue">
        <div className="wrap">
          <div className="split" style={{ alignItems: "center" }}>
            <div>
              <span className="eyebrow">International experience</span>
              <h2 className="h2" style={{ marginTop: 16, maxWidth: "15ch" }}>
                Engineering beyond borders.
              </h2>
              <p className="lead" style={{ marginTop: 20 }}>
                Our engineering experience spans multiple international markets,
                bringing practical automation and integration expertise to diverse
                industrial environments.
              </p>
              <Link href="/projects#markets" className="btn btn--on-dark" style={{ marginTop: 24 }}>
                See the markets on the globe
              </Link>
            </div>
            <div
              className="glass-dark"
              style={{ padding: 24, display: "grid", gap: 14 }}
            >
              {[
                ["6", "markets with engineering experience"],
                ["7", "heritage programmes at Bona fide Digital Services"],
                ["6", "stack layers chosen after the architecture"],
              ].map(([n, t]) => (
                <div key={t} style={{ display: "flex", gap: 16, alignItems: "baseline" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 30,
                      fontWeight: 600,
                      color: "#fff",
                      lineHeight: 1,
                      minWidth: 24,
                    }}
                  >
                    {n}
                  </span>
                  <span style={{ fontSize: 13, color: "#b6bdc9", lineHeight: 1.5 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal delay={60}>
            <HeritageGlobe />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split" style={{ alignItems: "start" }}>
            <Reveal>
              <span className="eyebrow">Questions</span>
              <h2 className="h2" style={{ marginTop: 16, maxWidth: "13ch" }}>
                Technology, honestly.
              </h2>
              <p className="lead" style={{ marginTop: 20 }}>
                Where AI belongs, what happens to legacy control, and who owns the
                system afterwards.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <Accordion items={TECH_FAQ} />
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title="Not sure what your plant already has?"
        body="That is what the audit is for. We inventory the controls, data and interfaces before proposing anything new."
        primary={{ href: "/contact", label: "Book the audit" }}
        secondary={{ href: "/projects", label: "See the delivery record" }}
      />
    </>
  );
}
