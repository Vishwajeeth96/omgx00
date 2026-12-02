"use client";

import Link from "next/link";
import LogoLoop from "./LogoLoop";

const CLIENTS = [
  "Ashok Leyland",
  "Bosch",
  "TVS Motor Company",
  "APC",
  "IFB",
  "Wrigley's",
  "Southern Railways",
  "Indian Railways",
  "BMTC",
  "GVK",
];

export default function ClientLoop({
  variant = "band",
}: {
  variant?: "band" | "inline";
}) {
  const logos = CLIENTS.map((name) => ({
    node: <span className="client-mark">{name}</span>,
    title: name,
    ariaLabel: `${name} — see the delivered project record`,
  }));

  return (
    <section
      className={variant === "band" ? "clients" : "clients clients--inline"}
      aria-label="Companies served"
    >
      <div className="wrap clients__head">
        <span className="eyebrow">Companies served</span>
        <p>
          Delivered under Bona fide Digital Services on factory floors and
          public infrastructure.{" "}
          <Link href="/projects#heritage" className="clients__record">
            See the delivery record
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </Link>
        </p>
      </div>
      <div className="clients__loop">
        <LogoLoop
          logos={logos}
          speed={70}
          logoHeight={26}
          gap={64}
          pauseOnHover
          fadeOut
          fadeOutWidth={0.1}
        />
      </div>
    </section>
  );
}
