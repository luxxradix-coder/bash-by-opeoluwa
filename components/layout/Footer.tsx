import Link from "next/link";
import { footerNav, siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer id="footer" className="bg-ink text-bone">
      <Container className="py-section">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand + contact */}
          <div className="md:col-span-5">
            <p className="font-display text-2xl tracking-[0.16em]">
              {siteConfig.wordmark}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-bone/70">
              Architectural luxury ready-to-wear, designed and made in Lagos for
              the modern African woman.
            </p>
            <address className="mt-6 not-italic text-sm leading-relaxed text-bone/70">
              {/* TODO: replace with real atelier address + contact */}
              {siteConfig.contact.addressLine}
              <br />
              {siteConfig.contact.city}
              <br />
              <a href={`mailto:${siteConfig.contact.email}`} className="transition-colors hover:text-clay">
                {siteConfig.contact.email}
              </a>
            </address>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {footerNav.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h2 className="text-eyebrow text-bone/50">{col.heading}</h2>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-bone/80 transition-colors hover:text-clay"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-16 flex flex-col gap-6 border-t border-bone/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {siteConfig.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-eyebrow text-bone/70 transition-colors hover:text-clay"
              >
                {s.label}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-eyebrow text-bone/50">
            <span>Prices in ₦ / USD</span>
            <span aria-hidden>·</span>
            <span>© {2026} {siteConfig.name}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
