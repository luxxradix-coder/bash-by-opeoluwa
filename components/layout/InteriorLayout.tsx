import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

/*
  Shared chrome for interior (non-home) pages. The header renders solid
  from the top (there's no full-bleed hero behind it), and the title band
  carries enough top padding to clear the fixed header + announcement bar.
*/
export function InteriorLayout({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <>
      <Header forceSolid />
      <main id="main" className="pb-section pt-36 sm:pt-40">
        <Container>
          <header className="max-w-3xl border-b border-line pb-10">
            <Eyebrow withRule>{eyebrow}</Eyebrow>
            <h1 className="font-display mt-4 text-4xl font-light leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">
              {title}
            </h1>
            {intro && (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone">{intro}</p>
            )}
          </header>
        </Container>
        {children}
      </main>
      <Footer />
    </>
  );
}
