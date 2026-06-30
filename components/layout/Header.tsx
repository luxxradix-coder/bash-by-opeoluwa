"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { primaryNav, siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "./MobileMenu";

/* Small inline icons keep the header dependency-free. */
function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.4" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function IconBag() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 8h12l-1 12H7L6 8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M9 8a3 3 0 0 1 6 0" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Header({ forceSolid = false }: { forceSolid?: boolean }) {
  const [announce, setAnnounce] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Interior pages (no full-bleed hero behind the header) render solid
  // from the top; the home page is transparent until scrolled.
  const solid = forceSolid || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Return focus to the trigger when the mobile menu closes.
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement bar — thin, dismissible */}
      {announce && (
        <div className="bg-ink text-bone">
          <Container className="flex items-center justify-center gap-4 py-2.5">
            <p className="text-eyebrow text-center text-bone/90">
              {/* TODO: replace announcement copy in content/site.ts */}
              {siteConfig.announcement}
            </p>
            <button
              type="button"
              onClick={() => setAnnounce(false)}
              aria-label="Dismiss announcement"
              className="shrink-0 text-bone/70 transition-colors hover:text-bone"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </Container>
        </div>
      )}

      {/* Main nav — transparent over hero, solid on scroll */}
      <div
        className={`transition-colors duration-500 ${
          solid
            ? "border-b border-line bg-bone/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <Container className="flex items-center justify-between py-4 lg:py-5">
          {/* Left: mobile menu trigger + desktop nav */}
          <div className="flex items-center gap-6 lg:w-1/3">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              className="lg:hidden"
            >
              <IconMenu />
            </button>
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-7">
                {primaryNav.slice(0, 3).map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-eyebrow text-ink/80 transition-colors hover:text-clay"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Center: wordmark */}
          <div className="lg:w-1/3 lg:text-center">
            <Link
              href="/"
              className="font-display text-lg tracking-[0.18em] text-ink sm:text-xl"
              aria-label={`${siteConfig.name} — home`}
            >
              {siteConfig.wordmark}
            </Link>
          </div>

          {/* Right: secondary nav + utilities */}
          <div className="flex items-center justify-end gap-5 lg:w-1/3">
            <nav aria-label="Secondary" className="hidden lg:block">
              <ul className="flex items-center gap-7">
                {primaryNav.slice(3).map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-eyebrow text-ink/80 transition-colors hover:text-clay"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {/* TODO: wire search to a real search experience */}
            <button type="button" aria-label="Search" className="text-ink transition-colors hover:text-clay">
              <IconSearch />
            </button>
            {/* TODO: wire cart to commerce backend (Shopify Storefront) */}
            <a href="#" aria-label="Cart, 0 items" className="text-ink transition-colors hover:text-clay">
              <IconBag />
            </a>
          </div>
        </Container>
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
