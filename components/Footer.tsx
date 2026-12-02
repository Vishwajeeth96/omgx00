import Link from "next/link";
import Image from "next/image";

const EXPLORE = [
  { href: "/audit", label: "21-day audit" },
  { href: "/solutions", label: "Verticals" },
  { href: "/engineering", label: "Engineering" },
  { href: "/technologies", label: "Technologies" },
];

const COMPANY = [
  { href: "/projects", label: "Projects & heritage" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Image
              src="/brand/omgx-logo.jpg"
              alt="OMGX AI mark"
              width={46}
              height={46}
            />
            <p>
              Applied AI and industrial engineering. We find where the operation
              loses value, then engineer systems that hold up under production
              load.
            </p>
            <p style={{ marginTop: 16, color: "rgba(237,239,242,0.55)" }}>
              AI-Powered Immersion
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              {EXPLORE.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              {COMPANY.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-cta-block">
            <h4>Start here</h4>
            <p className="footer-big">21 days.</p>
            <p style={{ color: "rgba(237,239,242,0.7)", fontSize: 14 }}>
              One audit. A complete loss map and an engineering roadmap.
            </p>
            <Link href="/contact" className="btn btn--primary btn--sm">
              Book the audit
            </Link>
          </div>
        </div>

        <div className="footer-line">
          <span>© {year} OMGX AI. All rights reserved.</span>
          <span style={{ fontFamily: "var(--font-mono)" }}>
            Engineering beyond borders · India · Vietnam · China · Singapore ·
            Indonesia · Kenya
          </span>
        </div>
      </div>
    </footer>
  );
}
