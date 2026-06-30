import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { press } from "@/content/editorial";

/*
  Press / "As seen in" — a quiet credibility row.
  Wordmarks are text placeholders; swap for real publication SVG logos.
*/
export function Press() {
  return (
    <section id="press" className="border-t border-line bg-bone py-16">
      <Container>
        <Reveal className="text-center">
          <p className="text-eyebrow text-stone">As seen in</p>
        </Reveal>
        <Reveal delay={0.05}>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-16">
            {press.map((name) => (
              <li
                key={name}
                /* TODO: replace text wordmark with the publication's SVG logo */
                className="font-display text-lg tracking-[0.12em] text-stone/70 transition-colors hover:text-ink sm:text-xl"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
