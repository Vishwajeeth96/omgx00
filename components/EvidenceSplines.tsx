"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { EVIDENCE } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/device";

export default function EvidenceSplines() {
  const host = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !host.current) return;
    const paths = host.current.querySelectorAll<SVGPathElement>(".proof-splines path");
    paths.forEach((p) => {
      p.style.strokeDasharray = "1";
      p.style.strokeDashoffset = "1";
    });
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        paths.forEach((p, i) => {
          p.style.transition = `stroke-dashoffset 1.1s cubic-bezier(0.2, 0.7, 0.1, 1) ${i * 90}ms`;
          p.style.strokeDashoffset = "0";
        });
        io.disconnect();
      },
      { threshold: 0.15 },
    );
    io.observe(host.current);
    return () => io.disconnect();
  }, [reduced]);

  const rows = EVIDENCE.length;
  const y = (i: number) => ((i + 0.5) / rows) * 100;

  return (
    <div className="proof" ref={host}>
      <div className="proof-rows">
        <svg
          className="proof-splines"
          viewBox="0 0 170 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="14" y1="0" x2="14" y2="100" stroke="rgba(11,14,20,0.16)" strokeWidth="1" />
          <circle cx="14" cy="0" r="3" fill="var(--signal)" />
          {EVIDENCE.map((e, i) => (
            <path
              key={e.value + e.work}
              pathLength={1}
              d={`M14 ${y(i) - 8} C 14 ${y(i) - 1}, 44 ${y(i) - 1}, 60 ${y(i)} S 128 ${y(i)}, 166 ${y(i)}`}
              fill="none"
              stroke="rgba(37,99,235,0.62)"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {EVIDENCE.map((e, i) => (
          <Link key={e.value + e.work} href="/projects" className="proof-row">
            <span className="proof-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="proof-value">
              {e.value}
              <em>{e.unit}</em>
            </span>
            <span className="proof-fact">
              {e.fact}
              <span className="proof-src">
                {e.client} — {e.work}
              </span>
            </span>
            <svg className="proof-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </Link>
        ))}
      </div>
      <p className="proof-note">
        Project-specific technical facts from documented work. They describe
        individual systems, not company-wide statistics.
      </p>
    </div>
  );
}
