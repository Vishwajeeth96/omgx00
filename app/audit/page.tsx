import type { Metadata } from "next";
import Link from "next/link";
import Masthead from "@/components/Masthead";
import AuditTimeline from "@/components/AuditTimeline";
import Accordion from "@/components/Accordion";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import HowWeWork from "@/components/HowWeWork";
import AuditSides from "@/components/AuditSides";
import { AUDIT_OUTPUTS, AUDIT_FAQ, LOSSES } from "@/lib/content";

export const metadata: Metadata = {
  title: "21-Day Operations Audit",
  description:
    "A fixed-scope engineering assessment: understand the operation in 21 days, analyse the seven losses, and receive a prioritised implementation roadmap.",
};

export default function AuditPage() {
  return (
    <>
      <Masthead
        eyebrow="Operations audit"
        title={
          <>
            21 days to know exactly where the money goes.
          </>
        }
        lead="A fixed-scope engineering assessment of your operation. We walk the floor, map the losses, trace them to their causes, and return a prioritised roadmap — with no implementation commitment attached."
        meta={[
          "Fixed 21-day scope",
          "3 phases",
          "Closing review",
          "Implementation optional",
        ]}
      />

      <section className="section section--tight">
        <div className="wrap">
          <div className="split">
            <Reveal>
              <div>
                <span className="eyebrow">What it is</span>
                <h2 className="h2" style={{ marginTop: 16, maxWidth: "16ch" }}>
                  An engineering assessment, not a consulting deck.
                </h2>
                <p className="lead" style={{ marginTop: 20 }}>
                  Findings are traced to physical causes on the floor and
                  expressed as engineering requirements. Every claim we make in
                  the closing review is tied to something we observed, measured
                  or were shown.
                </p>
                <p
                  className="body-muted"
                  style={{ marginTop: 16, fontSize: 14, maxWidth: "58ch" }}
                >
                  Where data does not exist, that absence is a finding in itself:
                  it tells us what would need sensing before an intervention
                  could be measured.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="card" style={{ padding: "var(--s6)" }}>
                <h3 className="h3" style={{ marginBottom: 16 }}>
                  What is not included
                </h3>
                <ul style={{ display: "grid", gap: 14 }}>
                  {[
                    "Implementation, procurement or commissioning",
                    "Software licensing or platform subscriptions",
                    "Certification, statutory inspection or safety sign-off",
                    "Site works or physical installation",
                  ].map((t) => (
                    <li
                      key={t}
                      style={{
                        display: "flex",
                        gap: 12,
                        fontSize: 14,
                        color: "var(--text-soft)",
                        lineHeight: 1.5,
                        paddingBottom: 14,
                        borderBottom: "1px solid var(--border)",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          color: "var(--signal)",
                          fontFamily: "var(--font-mono)",
                          fontSize: 11,
                          paddingTop: 2,
                        }}
                      >
                        ✕
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <p style={{ marginTop: 16, fontSize: 12, color: "var(--muted)" }}>
                  Anything needed beyond the audit is scoped separately, after
                  you have decided which opportunities are worth pursuing.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section audit">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">The 21 days</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  Understand. Analyse. Recommend.
                </h2>
              </div>
              <p className="lead">
                Three phases of seven days. Each phase ends with a defined output
                that the next phase builds on.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <AuditTimeline />
          </Reveal>
        </div>
      </section>

      <AuditSides />

      <HowWeWork />

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">Outputs</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  What you hold at day 21.
                </h2>
              </div>
              <p className="lead">
                Six artefacts, one closing review. Everything is documented so
                your own engineering team can act on it independently.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ul className="deliverables">
              {AUDIT_OUTPUTS.map((o, i) => (
                <li key={o}>
                  <span>0{i + 1}</span>
                  <strong>{o}</strong>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="stat-band" style={{ marginTop: 64 }}>
            <div>
              <strong className="tnum">7</strong>
              <span>Losses assessed on every engagement</span>
            </div>
            <div>
              <strong className="tnum">3</strong>
              <span>Phases, each seven days long</span>
            </div>
            <div>
              <strong className="tnum">1</strong>
              <span>Prioritised roadmap with dependencies sequenced</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ background: "var(--bg-deep)" }}>
        <div className="wrap">
          <div className="split">
            <Reveal>
              <div>
                <span className="eyebrow eyebrow--signal">Who it is for</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  Plants with a known problem and no agreed diagnosis.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <ul style={{ display: "grid", gap: 0 }}>
                {LOSSES.slice(0, 5).map((l) => (
                  <li
                    key={l.code}
                    style={{
                      display: "flex",
                      gap: 16,
                      padding: "14px 0",
                      borderBottom: "1px solid var(--border)",
                      alignItems: "baseline",
                    }}
                  >
                    <span
                      className="mono"
                      style={{ color: "var(--signal)", fontSize: 10 }}
                    >
                      {l.code}
                    </span>
                    <span style={{ fontSize: 14, color: "var(--text-soft)" }}>
                      {l.body}
                    </span>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 16, fontSize: 13, color: "var(--muted)" }}>
                If more than one of these is true, the audit is the right first
                step. If none is true, we will say so before you commit.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split" style={{ alignItems: "start" }}>
            <Reveal>
              <span className="eyebrow">Questions</span>
              <h2 className="h2" style={{ marginTop: 16, maxWidth: "14ch" }}>
                Before you book.
              </h2>
              <p className="lead" style={{ marginTop: 20 }}>
                Straight answers to what procurement and plant engineers ask us
                first.
              </p>
              <Link href="/contact" className="btn btn--primary" style={{ marginTop: 24 }}>
                Request the audit
              </Link>
            </Reveal>
            <Reveal delay={100}>
              <Accordion items={AUDIT_FAQ} />
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title="Day 22 is where the decision gets easy."
        body="You will know which losses matter, what each costs to address, and in what order. Implementation is a separate decision."
        primary={{ href: "/contact", label: "Book your 21-day audit" }}
        secondary={{ href: "/solutions", label: "See the solution areas" }}
      />
    </>
  );
}
