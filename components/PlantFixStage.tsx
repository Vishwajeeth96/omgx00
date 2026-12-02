"use client";

import { useEffect, useRef, useState } from "react";

/**
 * PlantFixStage: a 2D plant cell that is scanned, its losses marked, then fixed.
 * Four phases loop on a timer; reduced motion holds the resolved frame.
 */

const PHASES = [
  { key: "baseline", label: "Baseline", code: "T-21" },
  { key: "scan", label: "Scan", code: "LOSS MAP" },
  { key: "trace", label: "Trace", code: "ROOT CAUSE" },
  { key: "fix", label: "Engineer", code: "CONTROL" },
] as const;

type PhaseKey = (typeof PHASES)[number]["key"];

const MACHINES = [
  { x: 96, name: "PRESS-01", loss: "LOSS-01", metric: "18.4 h/wk" },
  { x: 272, name: "WELD-02", loss: "LOSS-04", metric: "6.2 % scrap" },
  { x: 448, name: "ASSY-03", loss: "LOSS-05", metric: "312 min" },
];

export default function PlantFixStage() {
  const [phase, setPhase] = useState<PhaseKey>("baseline");
  const [reduced, setReduced] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const visible = useRef(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setPhase("fix");
      return;
    }
    const el = host.current;
    if (el) {
      const io = new IntersectionObserver(([entry]) => {
        visible.current = entry.isIntersecting;
      });
      io.observe(el);
      return () => io.disconnect();
    }
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      if (!visible.current) return;
      setPhase((p) => {
        const i = PHASES.findIndex((x) => x.key === p);
        return PHASES[(i + 1) % PHASES.length].key;
      });
    }, 3200);
    return () => window.clearInterval(id);
  }, [reduced]);

  const order = (k: PhaseKey) => PHASES.findIndex((p) => p.key === k);
  const at = (k: PhaseKey) => order(phase) >= order(k);
  const fixed = phase === "fix";

  return (
    <div
      className="stage-visual pf"
      ref={host}
      data-phase={phase}
      role="img"
      aria-label="A production cell is scanned, three losses are located on individual machines, and an engineered control loop closes them."
    >
      <div className="pf-hud">
        <span className="pf-hud__live">
          <i aria-hidden="true" />
          {fixed ? "Closed loop" : "Audit live"}
        </span>
        <span className="pf-hud__code">{PHASES[order(phase)].code}</span>
      </div>

      <svg viewBox="0 0 640 640" aria-hidden="true">
        <defs>
          <linearGradient id="pf-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7f8fb" />
            <stop offset="1" stopColor="#dfe5ee" />
          </linearGradient>
          <linearGradient id="pf-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e9edf4" />
          </linearGradient>
          <pattern id="pf-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0v32" fill="none" stroke="rgba(11,14,20,0.055)" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="640" height="640" fill="url(#pf-floor)" />
        <rect x="0" y="0" width="640" height="640" fill="url(#pf-grid)" />

        {/* scan rail */}
        <g className="pf-rail">
          <line x1="48" y1="150" x2="592" y2="150" stroke="rgba(11,14,20,0.14)" strokeDasharray="2 6" />
          <line className="pf-sweep" x1="120" y1="120" x2="120" y2="560" stroke="rgba(37,99,235,0.55)" strokeWidth="2" />
          <line className="pf-sweep" x1="120" y1="120" x2="120" y2="560" stroke="rgba(37,99,235,0.16)" strokeWidth="18" />
        </g>

        {/* conveyor */}
        <g>
          <rect x="56" y="486" width="528" height="26" rx="6" fill="#cfd7e3" stroke="rgba(11,14,20,0.2)" />
          {Array.from({ length: 22 }).map((_, i) => (
            <circle key={i} cx={72 + i * 24} cy="499" r="4.2" fill="#f4f6fa" stroke="rgba(11,14,20,0.16)" />
          ))}
          <path className="pf-flow" d="M70 470 H570" stroke="rgba(37,99,235,0.5)" strokeWidth="2" strokeDasharray="6 12" />
        </g>

        {/* machines */}
        {MACHINES.map((m, i) => (
          <g key={m.name} className={`pf-machine${fixed ? " is-fixed" : ""}`} style={{ ["--i" as string]: i }}>
            <rect x={m.x} y="300" width="112" height="186" rx="8" fill="url(#pf-face)" stroke="rgba(11,14,20,0.24)" />
            <rect x={m.x + 10} y="314" width="92" height="58" rx="4" fill="#0d1119" />
            <rect x={m.x + 18} y="326" width="60" height="4" rx="2" fill="rgba(237,239,242,0.5)" />
            <rect x={m.x + 18} y="338" width="38" height="4" rx="2" fill="rgba(237,239,242,0.28)" />
            <circle className="pf-led" cx={m.x + 88} cy="330" r="5" fill={fixed ? "#2563eb" : "#c2362b"} />
            <rect x={m.x + 12} y="392" width="88" height="34" rx="4" fill="rgba(37,99,235,0.08)" stroke="rgba(37,99,235,0.28)" />
            <path d={`M${m.x + 20} 424 v-18 h14 v10 h16 v-16`} fill="none" stroke="rgba(11,14,20,0.35)" strokeWidth="1.5" />
            <rect x={m.x + 20} y="444" width="72" height="26" rx="3" fill="#eef1f6" stroke="rgba(11,14,20,0.16)" />
            <text x={m.x + 56} y="461" textAnchor="middle" className="pf-tag">
              {m.name}
            </text>
            <rect x={m.x} y="562" width="112" height="4" rx="2" fill="rgba(11,14,20,0.16)" />
          </g>
        ))}

        {/* loss callouts */}
        {MACHINES.map((m, i) => (
          <g
            key={m.loss}
            className={`pf-loss${at("scan") ? " is-shown" : ""}${fixed ? " is-cleared" : ""}`}
            style={{ ["--i" as string]: i }}
          >
            <line
              x1={m.x + 56}
              y1="300"
              x2={m.x + 56}
              y2="236"
              stroke={fixed ? "rgba(37,99,235,0.7)" : "rgba(194,54,43,0.7)"}
              strokeDasharray="3 4"
            />
            <rect
              x={m.x - 6}
              y="204"
              width="124"
              height="34"
              rx="5"
              fill={fixed ? "rgba(37,99,235,0.1)" : "rgba(194,54,43,0.08)"}
              stroke={fixed ? "rgba(37,99,235,0.55)" : "rgba(194,54,43,0.5)"}
            />
            <text x={m.x + 4} y="219" className="pf-chip" fill={fixed ? "#1747b8" : "#a32b22"}>
              {fixed ? "CLOSED" : m.loss}
            </text>
            <text x={m.x + 4} y="232" className="pf-chip pf-chip--dim">
              {fixed ? "control loop active" : m.metric}
            </text>
          </g>
        ))}

        {/* trace lines to the cabinet */}
        <g className={`pf-trace${at("trace") ? " is-shown" : ""}`}>
          {MACHINES.map((m, i) => (
            <path
              key={m.name}
              d={`M${m.x + 56} 300 C ${m.x + 56} 250, 300 210, 320 176`}
              fill="none"
              stroke="rgba(37,99,235,0.55)"
              strokeWidth="1.6"
              strokeDasharray="260"
              style={{ ["--i" as string]: i }}
            />
          ))}
        </g>

        {/* control cabinet */}
        <g className={`pf-cabinet${at("trace") ? " is-shown" : ""}`}>
          <rect x="252" y="108" width="136" height="74" rx="8" fill="#0d1119" stroke="rgba(11,14,20,0.5)" />
          <text x="266" y="130" className="pf-led-title">
            OMGX CONTROL
          </text>
          <rect x="266" y="140" width="108" height="6" rx="3" fill="rgba(237,239,242,0.2)" />
          <rect
            className="pf-cab-fill"
            x="266"
            y="140"
            width={fixed ? 108 : 34}
            height="6"
            rx="3"
            fill="#2563eb"
          />
          <text x="266" y="170" className="pf-led-num">
            {fixed ? "07 / 07 losses mapped" : "03 / 07 losses found"}
          </text>
        </g>

        {/* readout */}
        <g className={`pf-readout${fixed ? " is-shown" : ""}`}>
          <rect x="404" y="248" width="200" height="44" rx="6" fill="rgba(37,99,235,0.9)" />
          <text x="416" y="266" className="pf-readout__k">
            OEE 62.4% → 74.8%
          </text>
          <text x="416" y="282" className="pf-readout__v">
            vs. the audit baseline
          </text>
        </g>
      </svg>

      <div className="pf-steps" aria-hidden="true">
        {PHASES.map((p) => (
          <span key={p.key} data-on={at(p.key) ? "true" : "false"} data-current={p.key === phase ? "true" : "false"}>
            {p.label}
          </span>
        ))}
      </div>
    </div>
  );
}
