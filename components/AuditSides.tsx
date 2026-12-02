import Link from "next/link";
import Reveal from "@/components/Reveal";
import { LOSSES } from "@/lib/content";

const ENGINEERING = [
  {
    t: "Advanced automation & robotics",
    d: "Stations, cells and material handling designed around the constraint, not around a catalogue.",
  },
  {
    t: "Industrial AI & machine learning",
    d: "Models for parameter control, scrap prediction and scheduling that run on plant data.",
  },
  {
    t: "Machine vision & inspection",
    d: "In-process inspection with traceable decisions, deployed at line speed.",
  },
  {
    t: "Predictive monitoring",
    d: "Condition data on critical assets, failure modes learned from the machine itself.",
  },
  {
    t: "Embedded, IoT & sensors",
    d: "Rugged sensing and edge acquisition for the temperature, vibration and access of the site.",
  },
  {
    t: "Digital twin & simulation",
    d: "A model of the line used to test a change before it is commissioned.",
  },
  {
    t: "AR / VR & immersive interfaces",
    d: "Remote assist, training and 3D visualisation built on the same plant data.",
  },
  {
    t: "Connected data & industrial software",
    d: "SCADA, MES and historian integration under one data model.",
  },
];

export default function AuditSides() {
  return (
    <section className="section audit-sides" id="what-we-engineer">
      <div className="wrap">
        <Reveal>
          <div className="sec-head">
            <div>
              <span className="eyebrow">Two connected sides</span>
              <h2 className="h2" style={{ marginTop: 16 }}>
                What we audit. What we can engineer.
              </h2>
            </div>
            <p className="lead">
              The audit is deliberately separate from implementation. Every
              finding is written so your own team can act on it — or so we can,
              if you choose to continue.
            </p>
          </div>
        </Reveal>

        <div className="asides">
          <Reveal>
            <div className="asides__col">
              <div className="asides__head">
                <span className="asides__tag">SIDE A</span>
                <h3>What we audit</h3>
                <p>
                  Seven loss categories, each traced to a signal, a cause and the
                  value it releases.
                </p>
              </div>
              <ol className="asides__list">
                {LOSSES.map((l) => (
                  <li key={l.code} className="asides__item">
                    <span className="asides__code">{l.code}</span>
                    <span className="asides__name">{l.name}</span>
                    <span className="asides__meta">{l.signal.join(" · ")}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <div className="asides__edge" aria-hidden="true">
            <svg viewBox="0 0 64 420" preserveAspectRatio="none">
              <path d="M2 210h60" stroke="var(--border-strong)" strokeDasharray="3 5" />
              <circle cx="2" cy="210" r="4" fill="var(--signal)" />
              <circle cx="62" cy="210" r="4" fill="var(--accent)" />
              <path d="M54 203l8 7-8 7" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
            </svg>
          </div>

          <Reveal delay={80}>
            <div className="asides__col asides__col--b">
              <div className="asides__head">
                <span className="asides__tag asides__tag--b">SIDE B</span>
                <h3>What we can engineer</h3>
                <p>
                  Eight disciplines that turn a mapped loss into a running system.
                </p>
              </div>
              <ul className="asides__list">
                {ENGINEERING.map((e, i) => (
                  <li key={e.t} className="asides__item asides__item--b">
                    <span className="asides__code">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="asides__name">{e.t}</span>
                      <span className="asides__meta asides__meta--block">{e.d}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="asides__bridge">
            <p>
              <strong>Findings become a scoped plan.</strong> The audit ends with
              a prioritised roadmap, effort and dependency estimates, and a
              measurable baseline. Implementation is a separate decision.
            </p>
            <div className="asides__actions">
              <Link href="/contact" className="btn btn--primary">
                Book an audit
              </Link>
              <Link href="/engineering" className="link-arrow">
                How we engineer
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
