"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Branding", href: "/branding" },
  { label: "Video Production", href: "/video-production" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="gmh-header" id="main-header">
      <div className="gmh-header__inner">
        <Link href="/" className="gmh-header__logo" aria-label="Gradient Media House Home">
          <img
            src="/images/logo-white.png"
            alt="Gradient Media House"
            width={300}
            height={86}
            fetchPriority="high"
          />
        </Link>

        <nav className="gmh-nav" aria-label="Primary Menu">
          <ul className="gmh-nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`gmh-nav__link${isActive(item.href) ? " is-active" : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/contact" className="gmh-pill-btn gmh-nav__cta">
            Start Project <span aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            className="gmh-nav__burger"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </nav>
      </div>

      <div
        className={`gmh-drawer-overlay${menuOpen ? " is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />

      <div className={`gmh-drawer${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="gmh-drawer__head">
          <Link href="/" className="gmh-drawer__logo" onClick={() => setMenuOpen(false)}>
            {menuOpen && <img src="/images/logo-white.png" alt="Gradient Media House" />}
          </Link>
          <button
            type="button"
            className="gmh-drawer__close"
            aria-label="Close Menu"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
        </div>
        <nav className="gmh-drawer__nav" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`gmh-drawer__link${isActive(item.href) ? " is-active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
