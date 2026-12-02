"use client";

import { useState } from "react";
import { LOSSES } from "@/lib/content";

export default function LossesExplorer() {
  const [active, setActive] = useState(0);
  const loss = LOSSES[active];

  return (
    <div className="losses-grid">
      <ul className="loss-list" aria-label="Seven operational losses">
        {LOSSES.map((l, i) => (
          <li key={l.code}>
            <button
              type="button"
              className="loss-item"
              aria-expanded={i === active}
              aria-controls="loss-detail"
              onClick={() => setActive(i)}
            >
              <span className="code">{l.code}</span>
              <span className="name">{l.name}</span>
              <svg
                className="chev"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 3.5 11 8l-5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      <div className="loss-detail glass" id="loss-detail" aria-live="polite">
        <div
          className="mono"
          style={{
            color: "var(--signal)",
            letterSpacing: "0.14em",
            marginBottom: 8,
          }}
        >
          {loss.code} · {loss.signal.join(" / ")}
        </div>
        <h3>{loss.name}</h3>
        <p
          className="body-muted"
          style={{ fontSize: "var(--fs-sm)", marginBottom: "var(--s4)" }}
        >
          {loss.body}
        </p>
        <dl>
          <div>
            <dt>Where it hides</dt>
            <dd>{loss.cause}</dd>
          </div>
          <div>
            <dt>What we engineer</dt>
            <dd>{loss.opportunity}</dd>
          </div>
          <div>
            <dt>What it protects</dt>
            <dd>{loss.value}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
