"use client";

import { useEffect, useState } from "react";

const S = 33;
const OX = 300;
const OY = 232;

function iso(u: number, v: number, w = 0) {
  return {
    x: OX + (u - v) * S * 0.866,
    y: OY + (u + v) * S * 0.5 - w * S,
  };
}

function P(u: number, v: number, w = 0) {
  const p = iso(u, v, w);
  return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
}

type Box = {
  u: number;
  v: number;
  w: number;
  d: number;
  h: number;
  accent?: boolean;
};

function BoxShape({ b, index }: { b: Box; index: number }) {
  const { u, v, w, d, h } = b;
  return (
    <g className="iso-box" style={{ animationDelay: `${index * 90}ms` }}>
      <polygon
        points={`${P(u, v + d)} ${P(u + w, v + d)} ${P(u + w, v + d, h)} ${P(u, v + d, h)}`}
        fill={b.accent ? "#dbe6fb" : "#e6ebf3"}
        stroke="rgba(11,14,20,0.28)"
        strokeWidth="1"
      />
      <polygon
        points={`${P(u + w, v)} ${P(u + w, v + d)} ${P(u + w, v + d, h)} ${P(u + w, v, h)}`}
        fill={b.accent ? "#c5d6f8" : "#d5dce8"}
        stroke="rgba(11,14,20,0.28)"
        strokeWidth="1"
      />
      <polygon
        points={`${P(u, v, h)} ${P(u + w, v, h)} ${P(u + w, v + d, h)} ${P(u, v + d, h)}`}
        fill={b.accent ? "#eef4ff" : "#fbfcfe"}
        stroke="rgba(11,14,20,0.34)"
        strokeWidth="1.2"
      />
      {/* top detail lines */}
      <polyline
        points={`${P(u + 0.2, v + 0.2, h)} ${P(u + w - 0.2, v + 0.2, h)} ${P(u + w - 0.2, v + d - 0.2, h)}`}
        fill="none"
        stroke={b.accent ? "#2563eb" : "rgba(11,14,20,0.22)"}
        strokeWidth="1"
        strokeDasharray="3 4"
        opacity="0.8"
      />
    </g>
  );
}

const MACHINES: Box[] = [
  { u: 0.2, v: 1.6, w: 2.1, d: 2.0, h: 1.9 },
  { u: 3.6, v: 0.5, w: 2.4, d: 1.6, h: 2.5, accent: true },
  { u: 1.1, v: 4.3, w: 1.8, d: 1.8, h: 1.4 },
  { u: 4.3, v: 3.1, w: 1.9, d: 2.1, h: 1.7 },
];

const NODES = [
  { u: 1.25, v: 2.6, w: 2.1, label: "Line A" },
  { u: 4.8, v: 1.3, w: 2.7, label: "Press 04" },
  { u: 2.0, v: 5.2, w: 1.6, label: "Finish" },
  { u: 5.25, v: 4.15, w: 1.9, label: "Pack" },
];

const PHASES = [
  { key: 1, label: "Baseline survey", code: "Survey" },
  { key: 2, label: "Loss detection", code: "Diagnose" },
  { key: 3, label: "Root-cause trace", code: "Trace" },
  { key: 4, label: "Engineered state", code: "Engineer" },
];

export default function FactoryStage() {
  const [phase, setPhase] = useState(1);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduced(true);
      setPhase(4);
      return;
    }
    const t = setInterval(() => setPhase((p) => (p % 4) + 1), 4200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="stage-visual" data-phase={phase}>
      <div className="stage-caption" aria-hidden="true">
        <i />
        {reduced ? "Engineered state" : PHASES[phase - 1].label}
      </div>
      {!reduced && <div className="stage-scan" aria-hidden="true" />}

      <svg
        viewBox="0 0 600 600"
        role="img"
        aria-label="Isometric visualisation of a factory floor: machines are surveyed, red loss indicators appear, causes are traced, and an engineered future state is proposed."
      >
        <defs>
          <linearGradient id="floorFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#dbe2ee" stopOpacity="0.5" />
          </linearGradient>
          <radialGradient id="glowRed">
            <stop offset="0%" stopColor="#c2362b" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#c2362b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glowBlue">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* floor grid */}
        <g opacity="0.7">
          {Array.from({ length: 9 }).map((_, i) => (
            <line
              key={`a${i}`}
              x1={iso(i, 0).x}
              y1={iso(i, 0).y}
              x2={iso(i, 7).x}
              y2={iso(i, 7).y}
              stroke="rgba(11,14,20,0.10)"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={`b${i}`}
              x1={iso(0, i).x}
              y1={iso(0, i).y}
              x2={iso(8, i).x}
              y2={iso(8, i).y}
              stroke="rgba(11,14,20,0.10)"
              strokeWidth="1"
            />
          ))}
        </g>
        <polygon
          points={`${P(0, 0)} ${P(8, 0)} ${P(8, 7)} ${P(0, 7)}`}
          fill="url(#floorFade)"
          opacity="0.35"
          stroke="rgba(11,14,20,0.14)"
        />

        {/* conveyor spine */}
        <g opacity="0.8">
          <path
            d={`M${P(0.2, 3.7, 0.05)} L${P(8, 3.0, 0.05)}`}
            stroke="rgba(11,14,20,0.3)"
            strokeWidth="2"
          />
          <path
            d={`M${P(0.2, 3.95, 0.05)} L${P(8, 3.25, 0.05)}`}
            stroke="rgba(11,14,20,0.3)"
            strokeWidth="2"
          />
        </g>

        {/* machines */}
        {MACHINES.map((b, i) => (
          <BoxShape key={i} b={b} index={i} />
        ))}

        {/* phase 2: loss signals */}
        <g className="layer-loss">
          {NODES.slice(0, 3).map((n, i) => {
            const p = iso(n.u, n.v, n.w);
            return (
              <g key={i}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="30"
                  fill="url(#glowRed)"
                  className="loss-glow"
                  style={{ animationDelay: `${i * 400}ms` }}
                />
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="4"
                  fill="#c2362b"
                  className="loss-dot"
                  style={{ animationDelay: `${i * 400}ms` }}
                />
              </g>
            );
          })}
        </g>

        {/* phase 3: root-cause traces */}
        <g className="layer-trace" fill="none" stroke="#c2362b" strokeWidth="1.4">
          <path
            d={`M${P(1.25, 2.6, 2.1)} Q ${P(2.6, 1.8, 3.4)} ${P(4.8, 1.3, 2.7)}`}
            strokeDasharray="4 5"
            className="trace-line"
          />
          <path
            d={`M${P(2.0, 5.2, 1.6)} Q ${P(3.2, 4.2, 2.4)} ${P(4.8, 1.3, 2.7)}`}
            strokeDasharray="4 5"
            className="trace-line"
            style={{ animationDelay: "600ms" }}
          />
        </g>

        {/* phase 4: engineered state */}
        <g
          className="layer-engineer"
          fill="none"
          stroke="#2563eb"
          strokeWidth="1.6"
        >
          <path
            d={`M${P(1.25, 2.6, 2.2)} L${P(4.8, 1.3, 2.8)} L${P(5.25, 4.15, 2.0)} L${P(2.0, 5.2, 1.7)} Z`}
            strokeDasharray="6 6"
            className="flow-line"
          />
          {NODES.map((n, i) => {
            const p = iso(n.u, n.v, n.w);
            return (
              <g key={i} stroke="none">
                <circle cx={p.x} cy={p.y} r="18" fill="url(#glowBlue)" />
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="4.5"
                  fill="#ffffff"
                  stroke="#2563eb"
                  strokeWidth="1.6"
                />
              </g>
            );
          })}
        </g>
      </svg>

      <div className="stage-panels">
        <div className="stage-panel" style={{ left: "6%", top: "56%" }}>
          <b>Line A · utilisation</b>
          <strong className="tnum">78.4%</strong>
          <div className="spark" aria-hidden="true">
            {[3, 5, 4, 7, 6, 9, 7, 10, 8, 12].map((h, i) => (
              <i key={i} style={{ height: `${h * 1.2}px` }} />
            ))}
          </div>
        </div>
        <div
          className="stage-panel"
          style={{ right: "4%", top: "34%", animationDelay: "1.2s" }}
        >
          <b>Press 04 · downtime</b>
          <strong className="tnum" style={{ color: "var(--signal)" }}>
            6.2 h/wk
          </strong>
        </div>
        <div
          className="stage-panel"
          style={{ left: "18%", bottom: "5%", animationDelay: "2.4s" }}
        >
          <b>Energy · kWh / unit</b>
          <strong className="tnum">0.87</strong>
        </div>
      </div>

      <style jsx>{`
        .layer-loss,
        .layer-trace {
          opacity: 0;
          transition: opacity 500ms ease;
        }
        .layer-engineer {
          opacity: 0;
          transition: opacity 600ms ease;
        }
        .stage-visual[data-phase="2"] .layer-loss,
        .stage-visual[data-phase="3"] .layer-loss,
        .stage-visual[data-phase="4"] .layer-loss {
          opacity: 1;
        }
        .stage-visual[data-phase="3"] .layer-trace,
        .stage-visual[data-phase="4"] .layer-trace {
          opacity: 1;
        }
        .stage-visual[data-phase="4"] .layer-engineer {
          opacity: 1;
        }
        .loss-dot {
          animation: lossBlink 1.6s ease-in-out infinite;
        }
        .loss-glow {
          animation: glowPulse 2.4s ease-in-out infinite;
        }
        .trace-line {
          animation: dashMove 2.2s linear infinite;
        }
        .flow-line {
          animation: dashMove 1.8s linear infinite;
        }
        .iso-box {
          animation: boxIn 900ms cubic-bezier(0.22, 0.8, 0.24, 1) both;
        }
        @keyframes lossBlink {
          50% {
            opacity: 0.35;
          }
        }
        @keyframes glowPulse {
          50% {
            transform: scale(1.18);
            transform-origin: center;
          }
        }
        @keyframes dashMove {
          to {
            stroke-dashoffset: -40;
          }
        }
        @keyframes boxIn {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .layer-engineer,
          .layer-loss,
          .layer-trace {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
