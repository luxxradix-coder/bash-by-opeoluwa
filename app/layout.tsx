import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/site";

/*
  Self-hosted fonts via next/font — no external requests at runtime,
  no layout shift (font files are inlined with size-adjust fallbacks).
  - Fraunces: high-contrast editorial serif for display/headings.
  - Manrope:  clean grotesque for body, UI and uppercase labels.
*/
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  // Variable font: omit `weight` so the full axis range loads (required
  // when custom `axes` are requested).
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const siteUrl = siteConfig.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} — Architectural Luxury Ready-to-Wear`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "luxury womenswear",
    "ready-to-wear",
    "Lagos fashion designer",
    "West African luxury",
    "Bash by Opeoluwa",
    "contemporary African design",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Architectural Luxury Ready-to-Wear`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-default.svg", // TODO: replace with a 1200×630 brand OG image
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Lagos atelier`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Architectural Luxury Ready-to-Wear`,
    description: siteConfig.description,
    images: ["/images/og-default.svg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // JSON-LD Organization structured data for rich results.
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLine,
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    sameAs: siteConfig.socials.map((s) => s.href),
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} h-full`}
    >
      <body className="paper-grain flex min-h-full flex-col">
        {/* Skip link for keyboard / screen-reader users */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-bone"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
