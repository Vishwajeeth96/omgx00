"use client";

import { useState } from "react";
import { NINE_STAGES } from "@/lib/content";

export default function NineStages() {
  const [active, setActive] = useState(0);
  const s = NINE_STAGES[active];

  return (
    <div>
      <div
        className="stages-list"
        role="tablist"
        aria-label="Nine engineering stages"
      >
        {NINE_STAGES.map((stage, i) => (
          <button
            key={stage.n}
            type="button"
            role="tab"
            className="stage-chip"
            aria-selected={i === active}
            aria-controls="stage-panel"
            onClick={() => setActive(i)}
          >
            <span>{stage.n}</span>
            <strong>{stage.name}</strong>
          </button>
        ))}
      </div>

      <div
        className="stage-detail glass"
        id="stage-panel"
        role="tabpanel"
        aria-live="polite"
      >
        <div>
          <div className="mono" style={{ color: "var(--accent)", letterSpacing: "0.14em" }}>
            STAGE {s.n} / 09
          </div>
          <h3 style={{ marginTop: 10 }}>{s.name}</h3>
          <p>{s.body}</p>
          <div className="stage-outputs">
            {s.outputs.map((o) => (
              <span className="chip" key={o}>
                {o}
              </span>
            ))}
          </div>
        </div>
        <div
          aria-hidden="true"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            background: "var(--border)",
            border: "1px solid var(--border)",
            borderRadius: "var(--r1)",
            overflow: "hidden",
          }}
        >
          {NINE_STAGES.map((st, i) => (
            <div
              key={st.n}
              style={{
                background:
                  i === active
                    ? "var(--stage)"
                    : i < active
                      ? "rgba(37,99,235,0.1)"
                      : "rgba(255,255,255,0.7)",
                color: i === active ? "#fff" : "var(--muted)",
                padding: "12px 10px",
                minHeight: 62,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "background 260ms ease, color 260ms ease",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 9,
                  letterSpacing: "0.1em",
                  color: i === active ? "#8fb0ff" : "var(--accent)",
                }}
              >
                {st.n}
              </span>
              <span style={{ fontSize: 11, lineHeight: 1.2 }}>{st.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
