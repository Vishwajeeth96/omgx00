"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { COUNTRIES } from "@/lib/content";

const WorldGlobe = dynamic(() => import("./WorldGlobe"), {
  ssr: false,
  loading: () => (
    <div className="globe-loading" role="status">
      <span className="spinner-dim" />
      Loading globe
    </div>
  ),
});

export default function GlobeStage({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState(0);
  const country = COUNTRIES[selected];
  const onSelect = useCallback((i: number) => setSelected(i), []);

  return (
    <div className={`globe-stage${compact ? " globe-stage--compact" : ""}`}>
      <div className="globe-canvas">
        <WorldGlobe selected={selected} onSelect={onSelect} />
      </div>

      <div className="globe-ui">
        <div className="globe-top">
          <div className="globe-legend glass-dark">
            <span className="globe-eyebrow">
              <i /> Engineering experience
            </span>
            <strong>06 markets</strong>
            <span className="globe-sub">Bona fide Digital Services</span>
          </div>

          <div className="globe-readout glass-dark" aria-live="polite">
            <small>
              Market {String(selected + 1).padStart(2, "0")} / 06 · {country.role}
            </small>
            <h4>{country.name}</h4>
            <p>{country.relation}</p>
          </div>
        </div>

        <div className="globe-bottom">
          <div className="globe-tags" role="group" aria-label="Select a market">
            {COUNTRIES.map((c, i) => (
              <button
                key={c.name}
                type="button"
                className="globe-tag"
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
              >
                {c.name}
              </button>
            ))}
          </div>
          <div className="globe-meta">
            <p className="globe-disclaimer">
              Markets where Bona fide Digital Services has engineering
              experience. These are not offices and not a verified list of
              deployed sites.
            </p>
            <span className="mono">DRAG TO ROTATE · SELECT A MARKET</span>
          </div>
        </div>
      </div>
    </div>
  );
}
