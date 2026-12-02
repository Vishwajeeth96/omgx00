import Link from "next/link";

export default function CTABand({
  title = "Start with the losses, not the technology.",
  body = "A 21-day operations audit maps where your plant loses value and returns a prioritised engineering roadmap. No software sale attached.",
  primary = { href: "/contact", label: "Book your 21-day audit" },
  secondary = { href: "/audit", label: "See how the audit works" },
}: {
  title?: string;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="section section--tight">
      <div className="wrap">
        <div className="cta-band">
          <span className="eyebrow" style={{ color: "#8f98a8" }}>
            Next step
          </span>
          <h2 style={{ marginTop: 16 }}>{title}</h2>
          <p>{body}</p>
          <div className="cta-actions">
            <Link href={primary.href} className="btn btn--primary">
              {primary.label}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </Link>
            <Link href={secondary.href} className="btn btn--on-dark">
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
