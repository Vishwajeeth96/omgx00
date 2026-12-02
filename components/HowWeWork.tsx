"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/device";

const STEPS = [
  {
    day: "Day 1–3",
    title: "Access and alignment",
    copy: "Meet the plant head, agree data access and fix the boundary of the assessment. No scope creep, no surprises.",
  },
  {
    day: "Day 4–7",
    title: "Gemba walks",
    copy: "Walk every shift. Time the stops, photograph the flow and interview the operators who actually run the line.",
  },
  {
    day: "Day 8–11",
    title: "Data pull and reconciliation",
    copy: "Compare shift logs, SCADA history and what operators report. Where they disagree, that gap is the finding.",
  },
  {
    day: "Day 12–14",
    title: "Cause trees",
    copy: "Each of the seven losses is traced to equipment, method, material or measurement — not left as a symptom.",
  },
  {
    day: "Day 15–17",
    title: "Price the loss",
    copy: "Every loss is converted into rupees per month, with the assumption behind the number written down beside it.",
  },
  {
    day: "Day 18–21",
    title: "Roadmap and closing review",
    copy: "Fixes are sequenced by payback, effort and dependency, then defended in a closing review with your team.",
  },
];

export default function HowWeWork() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        rail.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".hww__list",
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        },
      );
      gsap.utils.toArray<HTMLElement>(".hww__step").forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0.45 },
          {
            opacity: 1,
            duration: 0.4,
            scrollTrigger: { trigger: step, start: "top 78%" },
          },
        );
        ScrollTrigger.create({
          trigger: step,
          start: "top 72%",
          onEnter: () => step.classList.add("is-lit"),
          onLeaveBack: () => step.classList.remove("is-lit"),
        });
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="section band-blue hww" ref={root}>
      <div className="wrap hww__grid">
        <div className="hww__aside">
          <span className="eyebrow">How we work</span>
          <p className="hww__big">
            21<span>days</span>
          </p>
          <h2 className="h2">What we do, day by day.</h2>
          <p className="lead">
            The audit runs as a working engagement, not a site visit. You see
            the plan, the evidence and the number behind every recommendation.
          </p>
        </div>

        <ol className="hww__list">
          <span className="hww__rail" aria-hidden="true">
            <span className="hww__rail-fill" ref={rail} />
          </span>
          {STEPS.map((s, i) => (
            <li className="hww__step" key={s.day}>
              <span className="hww__dot" aria-hidden="true" />
              <span className="hww__day">
                {String(i + 1).padStart(2, "0")} · {s.day}
              </span>
              <h3>{s.title}</h3>
              <p>{s.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
