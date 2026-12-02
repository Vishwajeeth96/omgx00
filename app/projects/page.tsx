import type { Metadata } from "next";
import Link from "next/link";
import Masthead from "@/components/Masthead";
import Reveal from "@/components/Reveal";
import ProjectArt from "@/components/ProjectArt";
import MarketLedger from "@/components/MarketLedger";
import ClientLoop from "@/components/ClientLoop";
import CTABand from "@/components/CTABand";
import { HERITAGE, OMGX_STATUS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects & Engineering Heritage",
  description:
    "Projects delivered by Bona fide Digital Services, our previous company — and the current status of OMGX AI work. Clearly attributed, nothing invented.",
};

export default function ProjectsPage() {
  return (
    <>
      <Masthead
        eyebrow="Projects & heritage"
        title="A delivery record, honestly attributed."
        lead="Our engineering heritage was built at Bona fide Digital Services, our previous company. The programmes below were delivered there. OMGX AI's own work is listed separately, with its status stated plainly."
        meta={["7 heritage programmes", "6 markets", "Predecessor disclosure", "No invented outcomes"]}
      />

      <section className="section section--tight" id="heritage">
        <div className="wrap">
          <Reveal>
            <div className="heritage-intro">
              <div>
                <span className="eyebrow">Our engineering heritage</span>
                <h2 className="h2" style={{ marginTop: 16, maxWidth: "16ch" }}>
                  Built at Bona fide Digital Services.
                </h2>
              </div>
              <div>
                <p className="lead" style={{ maxWidth: "52ch" }}>
                  Bona fide Digital Services is our previous company. These
                  industrial programmes — SCADA monitoring, automation, test rigs
                  and process control — were delivered during that period, and
                  are attributed to it here.
                </p>
                <p className="heritage-note">
                  Project descriptions are limited to the stated scope. Client
                  logos are not reproduced; no outcome figures are claimed.
                </p>
              </div>
            </div>
          </Reveal>

          <ClientLoop />

          <div className="heritage-grid heritage-grid--wide">
            {HERITAGE.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 60}>
                <article className="project project--heritage" style={{ height: "100%" }}>
                  <div className="project-art">
                    <ProjectArt kind={p.art} />
                  </div>
                  <div className="project-body">
                    <span className="co">{p.client}</span>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                    <span className="cat">{p.cat}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="heritage-foot">
              Bona fide Digital Services was the predecessor company. OMGX AI is a
              separate entity; heritage work is not presented as OMGX AI delivery.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section stage-dark band-blue" id="markets">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">Markets</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  Served industry in six markets.
                </h2>
              </div>
              <p className="lead">
                Bona fide Digital Services has engineering experience across six
                markets. Select a country to see how that experience is described
                — as experience, never as an office.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <MarketLedger />
          </Reveal>
        </div>
      </section>

      <section className="section" id="omgx">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="eyebrow">OMGX AI</span>
                <h2 className="h2" style={{ marginTop: 16 }}>
                  What we have done under OMGX AI.
                </h2>
              </div>
              <p className="lead">
                Kept separate from the heritage record, so that neither is
                overstated. Completed client work is published only when the
                client has cleared it for reference.
              </p>
            </div>
          </Reveal>

          <div className="status-grid">
            <Reveal>
              <div className="status-card">
                <div className="status-head">
                  <span className="status-dot status-dot--empty" aria-hidden="true" />
                  <span className="kicker">Completed engagements</span>
                </div>
                <p>{OMGX_STATUS.completed}</p>
                <Link href="/contact" className="link-arrow" style={{ marginTop: 12 }}>
                  Discuss a first engagement
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="status-card">
                <div className="status-head">
                  <span className="status-dot status-dot--prototype" aria-hidden="true" />
                  <span className="kicker">Ongoing prototypes — internal</span>
                </div>
                <ul className="proto-list">
                  {OMGX_STATUS.prototypes.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="proto-note">
                  Internal capability prototypes. No client, site or deployment is
                  implied.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title="The next programme can carry your name."
        body="If your plant has an operational problem that existing systems cannot see, that is exactly the work we take on."
        primary={{ href: "/contact", label: "Start a conversation" }}
        secondary={{ href: "/technologies", label: "See the stack" }}
      />
    </>
  );
}
