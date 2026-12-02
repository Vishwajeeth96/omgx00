"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const S = 30;
const OX = 300;
const OY = 250;

function iso(u: number, v: number, w = 0) {
  return {
    x: OX + (u - v) * S * 0.866,
    y: OY + (u + v) * S * 0.5 - w * S,
  };
}
const P = (u: number, v: number, w = 0) => {
  const p = iso(u, v, w);
  return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
};

type Box = { u: number; v: number; w: number; d: number; h: number };

const MACHINES: Box[] = [
  { u: 0.4, v: 1.4, w: 1.9, d: 1.7, h: 1.6 },
  { u: 3.4, v: 0.5, w: 2.1, d: 1.5, h: 2.3 },
  { u: 1.0, v: 4.0, w: 1.7, d: 1.7, h: 1.3 },
  { u: 4.2, v: 3.0, w: 1.8, d: 1.9, h: 1.5 },
];

function Box({ b, i }: { b: Box; i: number }) {
  const { u, v, w, d, h } = b;
  return (
    <g>
      <polygon
        points={`${P(u, v + d)} ${P(u + w, v + d)} ${P(u + w, v + d, h)} ${P(u, v + d, h)}`}
        fill="#eef1f6"
        stroke="rgba(11,14,20,0.3)"
      />
      <polygon
        points={`${P(u + w, v)} ${P(u + w, v + d)} ${P(u + w, v + d, h)} ${P(u + w, v, h)}`}
        fill="#dde3ec"
        stroke="rgba(11,14,20,0.3)"
      />
      <polygon
        points={`${P(u, v, h)} ${P(u + w, v, h)} ${P(u + w, v + d, h)} ${P(u, v + d, h)}`}
        fill="#fbfcfe"
        stroke="rgba(11,14,20,0.35)"
        strokeWidth="1.1"
      />
      <polyline
        points={`${P(u + 0.15, v + 0.15, h)} ${P(u + w - 0.15, v + 0.15, h)}`}
        stroke="rgba(11,14,20,0.16)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <polygon
        points={`${P(u + w * 0.15, v + d - 0.02, h * 0.55)} ${P(u + w * 0.45, v + d - 0.02, h * 0.55)} ${P(u + w * 0.45, v + d - 0.02, h * 0.2)} ${P(u + w * 0.15, v + d - 0.02, h * 0.2)}`}
        fill="rgba(37,99,235,0.14)"
        stroke="rgba(37,99,235,0.4)"
      />
      <text
        x={iso(u + w / 2, v + d, h).x}
        y={iso(u + w / 2, v + d, h).y - 6}
        fontSize="7"
        fill="rgba(11,14,20,0.45)"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        letterSpacing="1"
      >
        {`M-0${i + 1}`}
      </text>
    </g>
  );
}

const STAGES = [
  {
    n: "01",
    name: "Production",
    line: "A line runs, but output, losses and causes are not connected.",
  },
  {
    n: "02",
    name: "Loss detection",
    line: "Losses are located on the floor and named, not guessed at.",
  },
  {
    n: "03",
    name: "Root cause",
    line: "Each loss is traced to a physical or systemic cause.",
  },
  {
    n: "04",
    name: "Engineered solution",
    line: "Sensing, control and integration designed against the cause.",
  },
  {
    n: "05",
    name: "Validated improvement",
    line: "The change is measured against the baseline it replaced.",
  },
];

const CONVEYOR = `M${P(0.2, 2.7, 0.1)} L${P(7.4, 2.2, 0.1)}`;

export default function WorkflowStage() {
  const [stage, setStage] = useState(1);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduced(true);
      setStage(5);
      return;
    }
    const el = root.current;
    const path = pathRef.current;
    if (!el || !path) return;

    const ctx = gsap.context(() => {
      const length = path.getTotalLength();
      const products = gsap.utils.toArray<SVGCircleElement>(".product");

      products.forEach((dot, i) => {
        gsap.set(dot, { opacity: 0 });
        const t = { p: 0 };
        const move = () => {
          t.p = 0;
          gsap.to(t, {
            p: 1,
            duration: 7,
            ease: "none",
            delay: i * 1.4,
            repeat: -1,
            onUpdate: () => {
              const pt = path.getPointAtLength(t.p * length);
              dot.setAttribute("cx", String(pt.x));
              dot.setAttribute("cy", String(pt.y));
              dot.setAttribute("opacity", "1");
            },
          });
        };
        move();
      });

      const tl = gsap.timeline({ repeat: -1, defaults: { ease: "power2.inOut" } });
      gsap.set([".layer-loss", ".layer-cause", ".layer-solution"], { opacity: 0 });
      gsap.set(".layer-validated", { opacity: 0 });

      tl.call(() => setStage(1))
        .to(".layer-loss", { opacity: 1, duration: 0.6, delay: 2.6 })
        .call(() => setStage(2))
        .to(".loss-marker", { y: -2, duration: 0.25, stagger: 0.12, yoyo: true, repeat: 1 })
        .to(".layer-cause", { opacity: 1, duration: 0.6, delay: 1.4 })
        .call(() => setStage(3))
        .to(".sweep", { x: 540, duration: 1.6, ease: "none" })
        .to(".layer-solution", { opacity: 1, duration: 0.7, delay: 0.5 })
        .call(() => setStage(4))
        .to(".layer-validated", { opacity: 1, duration: 0.7, delay: 1.6 })
        .call(() => setStage(5))
        .to([".layer-loss", ".layer-cause"], { opacity: 0.25, duration: 0.6, delay: 1.2 })
        .to([".layer-loss", ".layer-cause", ".layer-solution", ".layer-validated"], {
          opacity: 0,
          duration: 0.6,
          delay: 0.6,
        })
        .call(() => setStage(1))
        .to({}, { duration: 1.2 });
    }, el);

    return () => ctx.revert();
  }, []);

  const s = STAGES[stage - 1];

  return (
    <div className="workflow" ref={root}>
      <div className="stage-visual workflow-visual" data-stage={stage}>
        <div className="stage-caption" aria-hidden="true">
          <i />
          {reduced ? "Validated improvement" : `${s.n} · ${s.name}`}
        </div>

        <svg
          viewBox="0 0 600 600"
          role="img"
          aria-label="Illustrative five-stage engineering workflow: production line, loss detection, root cause analysis, engineered solution and validated improvement."
        >
          <defs>
            <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#d9e1ee" stopOpacity="0.55" />
            </linearGradient>
            <radialGradient id="haloRed">
              <stop offset="0%" stopColor="#c2362b" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#c2362b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="haloBlue">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g opacity="0.65">
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={`g1${i}`}
                x1={iso(i, 0).x}
                y1={iso(i, 0).y}
                x2={iso(i, 7).x}
                y2={iso(i, 7).y}
                stroke="rgba(11,14,20,0.09)"
              />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={`g2${i}`}
                x1={iso(0, i).x}
                y1={iso(0, i).y}
                x2={iso(8, i).x}
                y2={iso(8, i).y}
                stroke="rgba(11,14,20,0.09)"
              />
            ))}
          </g>
          <polygon
            points={`${P(0, 0)} ${P(8, 0)} ${P(8, 7)} ${P(0, 7)}`}
            fill="url(#floor)"
            opacity="0.4"
            stroke="rgba(11,14,20,0.12)"
          />

          {/* conveyor */}
          <path d={CONVEYOR} stroke="rgba(11,14,20,0.28)" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d={CONVEYOR} stroke="#f7f8fb" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path ref={pathRef} d={CONVEYOR} stroke="none" fill="none" />

          {MACHINES.map((b, i) => (
            <Box key={i} b={b} i={i} />
          ))}

          {/* products on the line */}
          {Array.from({ length: 5 }).map((_, i) => (
            <g key={i} className="product">
              <rect x="-7" y="-9" width="14" height="11" rx="1.5" fill="#2563eb" opacity="0.85" />
              <rect x="-7" y="-9" width="14" height="4" rx="1.5" fill="#1747b8" opacity="0.6" />
            </g>
          ))}

          {/* stage 2: loss markers */}
          <g className="layer-loss" opacity="1">
            {[
              { u: 4.45, v: 1.25, h: 2.3, id: "LOSS-01", label: "Downtime" },
              { u: 2.3, v: 4.9, h: 1.3, id: "LOSS-02", label: "Bottleneck" },
              { u: 5.1, v: 3.95, h: 1.5, id: "LOSS-03", label: "Quality" },
            ].map((m, i) => {
              const p = iso(m.u, m.v, m.h);
              return (
                <g key={m.id} className="loss-marker">
                  <circle cx={p.x} cy={p.y} r="26" fill="url(#haloRed)" className="pulse" style={{ animationDelay: `${i * 300}ms` }} />
                  <circle cx={p.x} cy={p.y} r="4" fill="#c2362b" />
                  <g transform={`translate(${p.x + 10},${p.y - 26})`}>
                    <rect x="0" y="0" width="86" height="26" rx="3" fill="#ffffff" stroke="#c2362b" strokeWidth="1" opacity="0.96" />
                    <text x="7" y="10" fontSize="7.5" fill="#c2362b" fontFamily="var(--font-mono)" letterSpacing="0.8">
                      {m.id}
                    </text>
                    <text x="7" y="20" fontSize="8" fill="#0b0e14" fontFamily="var(--font-text)">
                      {m.label}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>

          {/* stage 3: diagnostic sweep + causes */}
          <g className="layer-cause" opacity="0">
            <rect className="sweep" x="-80" y="40" width="80" height="500" fill="url(#sweepGrad)" opacity="0.9">
              <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
            </rect>
            <defs>
              <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
                <stop offset="50%" stopColor="#2563eb" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[
              { u: 4.45, v: 1.25, h: 2.45, t: "Setup variance" },
              { u: 2.3, v: 4.9, h: 1.45, t: "Buffer starvation" },
              { u: 5.1, v: 3.95, h: 1.65, t: "Parameter drift" },
            ].map((c, i) => {
              const p = iso(c.u, c.v, c.h);
              return (
                <g key={c.t}>
                  <line x1={p.x} y1={p.y} x2={p.x} y2={p.y - 30} stroke="#c2362b" strokeDasharray="3 3" />
                  <circle cx={p.x} cy={p.y} r="2.5" fill="#c2362b" />
                  <text
                    x={p.x}
                    y={p.y - 35}
                    fontSize="8"
                    fill="#7a2119"
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    letterSpacing="0.6"
                  >
                    {i === 0 ? "CAUSE · " : ""}
                    {c.t.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </g>

          {/* stage 4: engineered solution */}
          <g className="layer-solution" opacity="0">
            <path
              d={`M${P(0.2, 2.7, 0.6)} L${P(7.4, 2.2, 0.6)}`}
              stroke="#2563eb"
              strokeWidth="1.4"
              strokeDasharray="5 5"
              fill="none"
            />
            {MACHINES.map((b, i) => {
              const p = iso(b.u + b.w, b.v + b.d / 2, b.h + 0.25);
              return (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="10" fill="url(#haloBlue)" />
                  <circle cx={p.x} cy={p.y} r="2.6" fill="#fff" stroke="#2563eb" strokeWidth="1.2" />
                </g>
              );
            })}
            <g transform="translate(322, 452)">
              <rect x="0" y="0" width="186" height="40" rx="4" fill="#0a0c10" opacity="0.92" />
              <text x="10" y="15" fontSize="7.5" fill="#8fb0ff" fontFamily="var(--font-mono)" letterSpacing="1">
                ENGINEERED CONTROL LOOP
              </text>
              <text x="10" y="29" fontSize="9" fill="#edeff2" fontFamily="var(--font-text)">
                Sense → analyse → correct at the cause
              </text>
            </g>
          </g>

          {/* stage 5: validated improvement */}
          <g className="layer-validated" opacity="0">
            {[0.25, 0.4, 0.55, 0.7, 0.85].map((f, i) => {
              const p = iso(0.6 + f * 6.4, 2.68 - f * 0.48, 0.2);
              return (
                <path
                  key={i}
                  d={`M${p.x - 4},${p.y - 4} l5,5 l9,-10`}
                  stroke="#1f9d63"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  opacity={0.9}
                />
              );
            })}
            <g transform="translate(36, 452)">
              <rect x="0" y="0" width="196" height="40" rx="4" fill="#ffffff" stroke="#1f9d63" opacity="0.96" />
              <text x="10" y="15" fontSize="7.5" fill="#1f7a4d" fontFamily="var(--font-mono)" letterSpacing="1">
                VALIDATED AGAINST BASELINE
              </text>
              <text x="10" y="29" fontSize="9" fill="#0b0e14" fontFamily="var(--font-text)">
                Measured, documented, handed over
              </text>
            </g>
          </g>
        </svg>
      </div>

      <div className="workflow-caption">
        <div className="workflow-steps" role="list" aria-label="Workflow stages">
          {STAGES.map((st, i) => (
            <span
              key={st.n}
              role="listitem"
              className="workflow-step"
              data-active={i === stage - 1}
              data-passed={i < stage - 1}
              aria-current={i === stage - 1 ? "step" : undefined}
            >
              <b>{st.n}</b>
              {st.name}
            </span>
          ))}
        </div>
        <p className="workflow-line" aria-live="off">
          <span>{s.name}.</span> {s.line}
        </p>
        <p className="workflow-note">
          Illustrative engineering workflow — not a measured plant result.
        </p>
      </div>

      <style jsx>{`
        .workflow-visual {
          aspect-ratio: 1 / 1;
        }
        .pulse {
          animation: ring 2.4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        @keyframes ring {
          50% {
            transform: scale(1.15);
            opacity: 0.65;
          }
        }
        .workflow-steps {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 10px;
        }
        .workflow-step {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 9px 4px 5px;
          border-radius: 999px;
          border: 1px solid var(--border);
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--muted);
          background: rgba(255, 255, 255, 0.55);
          transition: all 220ms var(--ease);
        }
        .workflow-step b {
          display: grid;
          place-items: center;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: rgba(11, 14, 20, 0.06);
          font-size: 8px;
          color: var(--muted);
        }
        .workflow-step[data-passed="true"] {
          color: var(--text-soft);
          border-color: rgba(37, 99, 235, 0.25);
        }
        .workflow-step[data-active="true"] {
          color: #fff;
          background: var(--stage);
          border-color: var(--stage);
        }
        .workflow-step[data-active="true"] b {
          background: var(--accent);
          color: #fff;
        }
        .workflow-line {
          font-size: 13px;
          color: var(--text-soft);
          line-height: 1.5;
          min-height: 40px;
        }
        .workflow-line span {
          font-weight: 600;
          color: var(--text);
        }
        .workflow-note {
          margin-top: 6px;
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--muted);
        }
      `}</style>
    </div>
  );
}
