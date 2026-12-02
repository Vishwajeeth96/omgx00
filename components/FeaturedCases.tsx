"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CASE_STUDIES } from "@/lib/content";
import ProjectArt from "@/components/ProjectArt";
import { usePrefersReducedMotion } from "@/lib/device";

export default function FeaturedCases() {
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();
  const host = useRef<HTMLDivElement>(null);

  // scroll the preview column in step with the index list
  useEffect(() => {
    if (reduced || !host.current) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(raf);
        if (e.isIntersecting) {
          raf = requestAnimationFrame(() => {
            host.current?.classList.add("is-pinned");
          });
        } else {
          raf = requestAnimationFrame(() => {
            host.current?.classList.remove("is-pinned");
          });
        }
      },
      { threshold: 0.2 },
    );
    io.observe(host.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const item = CASE_STUDIES[active];

  return (
    <div className="showcase" ref={host}>
      <div className="showcase-list" role="tablist" aria-label="Featured case studies">
        {CASE_STUDIES.map((c, i) => (
          <Link
            key={c.n}
            href="/projects"
            role="tab"
            aria-selected={i === active}
            className={`showcase-item${i === active ? " is-active" : ""}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <span className="showcase-n">{c.n}</span>
            <span className="showcase-client">{c.client}</span>
            <span className="showcase-title">{c.title}</span>
            <span className="showcase-cat">{c.cat}</span>
          </Link>
        ))}
      </div>

      <div className="showcase-preview" aria-live="polite">
        <div className="showcase-art" aria-hidden="true">
          <div className={`showcase-art-inner${reduced ? "" : " is-anim"}`} key={item.n}>
            <ProjectArt kind={item.art} />
          </div>
        </div>
        <div className="showcase-meta">
          <span className="showcase-fig">{item.fig}</span>
          <div className="showcase-specs">
            {item.specs.map((s) => (
              <span className="chip chip--stage" key={s}>
                {s}
              </span>
            ))}
          </div>
          <Link href="/projects" className="link-arrow">
            View the project file
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
