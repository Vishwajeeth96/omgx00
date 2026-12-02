import Link from "next/link";
import type { Metadata } from "next";
import FactoryStage from "@/components/PlantFixStage";
import LossesExplorer from "@/components/LossesExplorer";
import EvidenceSplines from "@/components/EvidenceSplines";
import CaseShowcase from "@/components/CaseShowcase";
import AuditTimeline from "@/components/AuditTimeline";
import NineStages from "@/components/NineStages";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import ProjectArt from "@/components/ProjectArt";
import DowntimeStat from "@/components/DowntimeStat";
import HeritageGlobe from "@/components/HeritageGlobe";
import ClientLoop from "@/components/ClientLoop";
import { VERTICALS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Think beyond. Engineer what's next.",
  description:
    "OMGX AI finds where industrial operations lose value in a 21-day audit, then engineers AI, automation and immersive systems that fix it.",
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>
                <span className="line-strong">
                  Your plant is <span className="line-signal">losing money.</span>
                </span>{" "}
                <span className="line-strong">We find it in 21 days.</span>{" "}
                <span className="line-strong line-map">Then we fix it.</span>{" "}
                <span className="line-strong">
                  You pay <span className="line-signal">from what we save.</span>
                </span>
              </h1>

              <div className="hero-actions">
                <Link href="/contact" className="btn btn--primary">
                  Book your 21-day audit
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </Link>
                <Link href="/audit" className="btn btn--ghost">
                  See how the audit works
                </Link>
              </div>

              <div className="hero-meta">
                <div>
                  <strong>
                    12 <span>years on factory floors</span>
                  </strong>
                </div>
                <div>
                  <strong>
                    100+ <span>industrial projects</span>
                  </strong>
                </div>
                <div>
                  <strong>
                    Paid <span>from verified savings</span>
                  </strong>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <FactoryStage />
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM — 11% downtime */}
      <section className="section problem">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">The problem</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  The loss is real. The location is not obvious.
                </h2>
              </div>
              <p className="lead">
                Most plants can name their biggest cost. Far fewer can point to
                the hours, the scrap and the waiting that never appear on a
                monthly report. That gap is where we work.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <DowntimeStat />
          </Reveal>
        </div>
      </section>

      {/* LOSSES */}
      <section className="section" style={{ background: "var(--bg-deep)" }}>
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">Where it hides</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  Seven places the money goes.
                </h2>
              </div>
              <p className="lead">
                Every loss has a signature on the floor. Open one to see what it
                looks like in the plant, why it stays invisible, and what we
                engineer against it.
              </p>
            </div>
          </Reveal>
          <LossesExplorer />
        </div>
      </section>

      {/* AUDIT */}
      <section className="section audit" id="audit">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">The offer</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  21 days. Three phases. A roadmap.
                </h2>
              </div>
              <div>
                <p className="lead">
                  Understand, analyse, recommend. The audit is fixed in scope and
                  delivered as an engineering assessment with a closing review.
                </p>
                <Link href="/audit" className="link-arrow" style={{ marginTop: 12 }}>
                  The full audit breakdown
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <AuditTimeline />
          </Reveal>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="section section--tight">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">Capability</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  Four verticals. One engineering standard.
                </h2>
              </div>
              <p className="lead">
                The team that assesses your plant is the team that builds the fix
                — control, AI, immersion and hardware under one roof.
              </p>
            </div>
          </Reveal>

          <div className="verticals">
            {VERTICALS.map((v, i) => (
              <Reveal key={v.n} delay={i * 70} as="article">
                <div className="vertical">
                  <Link href="/solutions" className="vlink" aria-label={`Solutions: ${v.title}`}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M3 11 11 3M4.5 3H11v6.5" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </Link>
                  <span className="vnum">VERTICAL {v.n}</span>
                  <div className="vertical-art" aria-hidden="true">
                    <ProjectArt kind={v.art} />
                  </div>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                  <div className="caps">
                    {v.caps.map((c) => (
                      <span className="chip" key={c}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBE — countries served */}
      <HeritageGlobe />

      {/* NINE STAGES */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">The method</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  Nine stages from diagnosis to a running system.
                </h2>
              </div>
              <p className="lead">
                The audit is the first three. The other six carry a fix from
                design through commissioning and into service.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <NineStages />
          </Reveal>
        </div>
      </section>

      {/* ENGINEERING EVIDENCE */}
      <section className="section proof-section" id="evidence">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">Selected engineering evidence</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  What the systems do.
                </h2>
              </div>
              <p className="lead">
                Project-specific technical facts from documented work. They
                describe individual systems, not company-wide statistics.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <EvidenceSplines />
          </Reveal>

          <div className="heritage-sub band-blue" id="record">
            <Reveal>
              <div className="sec-head">
                <div>
                  <span className="eyebrow">Delivery record</span>
                  <h2 className="h2" style={{ marginTop: 16 }}>
                    Engineering heritage at Bona fide Digital Services.
                  </h2>
                </div>
                <div>
                  <p className="lead">
                    Immersive interfaces, digital twins, machine vision and
                    predictive maintenance, delivered on live industrial
                    environments.
                  </p>
                  <Link href="/projects" className="link-arrow" style={{ marginTop: 12 }}>
                    All projects &amp; heritage
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </Link>
                </div>
              </div>
            </Reveal>

            <CaseShowcase />
            <ClientLoop variant="inline" />
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
