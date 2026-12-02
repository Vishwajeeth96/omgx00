"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/nav";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isActive = (href: string, children?: readonly { href: string }[]) =>
    pathname === href || !!children?.some((c) => c.href === pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="nav-shell" data-scrolled={scrolled || open}>
        <div className="nav">
          <Link href="/" className="brand" aria-label="OMGX AI — home">
            <Image
              src="/brand/omgx-logo.jpg"
              alt=""
              width={38}
              height={38}
              priority
            />
            <span className="brand-text">
              <strong>OMGX AI</strong>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {NAV.map((item) =>
              item.children ? (
                <div className="nav-item" key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="sub-link"
                  >
                    {item.label}
                    <svg
                      width="9"
                      height="9"
                      viewBox="0 0 10 10"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1.5 3.5 5 7l3.5-3.5"
                        stroke="currentColor"
                        strokeWidth="1.3"
                      />
                    </svg>
                  </Link>
                  <div className="nav-sub">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        aria-current={pathname === c.href ? "page" : undefined}
                      >
                        {c.label}
                        <small>Stack &amp; vendors</small>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <Link href="/contact" className="btn btn--primary btn--sm nav-cta">
            Book an audit
            <Arrow />
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label="Mobile">
            {NAV.map((item, i) => (
              <FragmentRow
                key={item.href}
                href={item.href}
                label={item.label}
                index={i}
                active={isActive(item.href)}
                children={
                  "children" in item && item.children
                    ? [...item.children]
                    : undefined
                }
              />
            ))}
          </nav>
          <Link href="/contact" className="btn btn--primary">
            Book your 21-day audit
            <Arrow />
          </Link>
        </div>
      )}
    </>
  );
}

function FragmentRow({
  href,
  label,
  index,
  active,
  children,
}: {
  href: string;
  label: string;
  index: number;
  active: boolean;
  children?: { href: string; label: string }[];
}) {
  return (
    <>
      <Link href={href} aria-current={active ? "page" : undefined}>
        {label}
        <small>{String(index + 1).padStart(2, "0")}</small>
      </Link>
      {children?.map((c) => (
        <div key={c.href} className="mobile-sub">
          <Link href={c.href}>{c.label}</Link>
        </div>
      ))}
    </>
  );
}

function Arrow() {
  return (
    <svg
      className="arrow"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 7h11M7.5 2.5 12 7l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
