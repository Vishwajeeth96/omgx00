"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CASE_STUDIES } from "@/lib/content";
import ProjectArt from "@/components/ProjectArt";
import { ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/device";

export default function CaseShowcase() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();
  const current = CASE_STUDIES[active];

  useEffect(() => {
    if (reduced) return;
    const triggers = itemRefs.current
      .filter((el): el is HTMLLIElement => !!el)
      .map((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        }),
      );
    return () => triggers.forEach((t) => t.kill());
  }, [reduced]);

  return (
    <section className="case" aria-labelledby="case-title">
      <div className="wrap">
        <div className="case__head">
          <div>
            <span className="eyebrow eyebrow--signal">Featured case studies</span>
            <h2 className="h2" id="case-title" style={{ marginTop: 16 }}>
              Selected projects.
            </h2>
          </div>
          <div>
            <p className="lead case__intro">
              Five documented systems, from engine assembly lines to underwater
              monitoring. Scroll the list to preview each one.
            </p>
            <Link href="/projects#heritage" className="link-arrow case__link">
              View the heritage record
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="case__body">
          <div className="case__visual" aria-hidden="true">
            <div className="case__frame">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current.n}
                  className="case__frame-inner"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: reduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProjectArt kind={current.art} />
                </motion.div>
              </AnimatePresence>
              <span className="case__frame-tag">{current.fig}</span>
            </div>
            <p className="case__visual-label">{current.cat}</p>
            <div className="case__specs">
              {current.specs.map((s) => (
                <span className="chip chip--stage" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          <ol className="case__list">
            {CASE_STUDIES.map((c, i) => (
              <li
                key={c.n}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
              >
                <Link
                  href="/projects#heritage"
                  className={`case__item${i === active ? " is-active" : ""}`}
                  onFocus={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                >
                  <span className="case__text">
                    <span className="case__client">{c.client}</span>
                    <span className="case__title">{c.title}</span>
                    <span className="case__meta">
                      <span className="chip chip--stage">{c.cat}</span>
                    </span>
                    <span className="case__summary">{c.body}</span>
                    <span className="case__mobile-visual">
                      <ProjectArt kind={c.art} />
                      <span className="case__mobile-tag">{c.fig}</span>
                    </span>
                  </span>
                  <span className="case__cta">
                    Project file <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
