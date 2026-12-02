"use client";

import { useState } from "react";
import { AUDIT_PHASES } from "@/lib/content";

export default function AuditTimeline({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  const p = AUDIT_PHASES[active];

  return (
    <div>
      <div className="audit-phases" role="tablist" aria-label="Audit phases">
        {AUDIT_PHASES.map((phase, i) => (
          <button
            key={phase.id}
            role="tab"
            type="button"
            className="phase-tab"
            aria-selected={i === active}
            aria-controls="audit-panel"
            id={`tab-${phase.id}`}
            onClick={() => setActive(i)}
          >
            <span className="days">
              {phase.phase} · {phase.days}
            </span>
            <h3>{phase.title}</h3>
            <p>{phase.summary}</p>
          </button>
        ))}
      </div>

      <div
        className="audit-body glass"
        role="tabpanel"
        id="audit-panel"
        aria-labelledby={`tab-${p.id}`}
      >
        <div>
          <div className="eyebrow" style={{ marginBottom: 16 }}>
            {p.days} · {p.title.toUpperCase()}
          </div>
          <ol className="audit-timeline">
            {p.activities.map((a, i) => (
              <li className="audit-step" key={a}>
                <span
                  className="mono"
                  style={{
                    color: "var(--muted)",
                    fontSize: 10,
                    display: "block",
                    marginBottom: 2,
                  }}
                >
                  DAY {String(active * 7 + Math.min(i, 6) + 1).padStart(2, "0")}
                </span>
                <p>{a}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="audit-visual">
          <span className="mono" style={{ color: "#8fb0ff" }}>
            OUTPUT · {p.phase.toUpperCase()}
          </span>
          {!compact && (
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--fs-xl)",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                color: "#fff",
                marginTop: 4,
              }}
            >
              {p.title}
            </p>
          )}
          <svg
            viewBox="0 0 240 150"
            width="100%"
            aria-hidden="true"
            style={{ marginBlock: "auto" }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <line
                key={i}
                x1={20 + i * 36}
                y1="20"
                x2={20 + i * 36}
                y2="130"
                stroke="rgba(255,255,255,0.07)"
              />
            ))}
            <polyline
              points="20,110 56,96 92,102 128,74 164,80 200,44 220,38"
              fill="none"
              stroke="#6f9bff"
              strokeWidth="2"
            />
            <circle cx="220" cy="38" r="3.5" fill="#fff" />
            <polyline
              points="20,124 56,120 92,122 128,112 164,114 200,104 220,100"
              fill="none"
              stroke="rgba(194,54,43,0.75)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>
          <div className="deliverable">
            <small>End of phase deliverable</small>
            <strong>{p.deliverable}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
