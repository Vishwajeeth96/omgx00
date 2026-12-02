"use client";

import { useState } from "react";
import { locations } from "@/lib/globe/locations";
import RouteGlobe from "@/components/globe/RouteGlobe";
import { usePrefersReducedMotion } from "@/lib/device";

export default function HeritageGlobe({ embed = false }: { embed?: boolean }) {
  const [active, setActive] = useState<number | null>(0);
  const reduced = usePrefersReducedMotion();

  return (
    <section className={`globe${embed ? " globe--embed" : ""}`}>
      <div className={embed ? "" : "wrap"}>
        <div className="globe__inner">
          <div>
            {!embed && <span className="eyebrow">Countries served</span>}
            {!embed && (
              <h2 className="globe__title h2">
                Served in these countries as bona fide digital solutions.
              </h2>
            )}
            <p className="lead">
              OMGX AI is the engineering arm of Bona fide Digital Services LLP.
              Work is delivered from our Bengaluru engineering base, on client
              sites, and remotely across five time zones.
            </p>

            <div className="globe__list">
              {locations.map((l, i) => (
                <button
                  key={l.key}
                  type="button"
                  className="globe__item globe-tag"
                  aria-pressed={i === active}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span className="globe__dot" aria-hidden="true" />
                  <span className="globe__name">{l.name}</span>
                  <span className="globe__detail">{l.detail}</span>
                </button>
              ))}
            </div>

            <p className="globe__note lead">
              Where the work is delivered follows the work itself: machines are
              wired and commissioned on site; models and software are built and
              monitored from Bengaluru.
            </p>
          </div>

          <div className="globe__visual">
            <RouteGlobe
              locations={locations}
              originKey="india"
              active={active}
              reduced={reduced}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
