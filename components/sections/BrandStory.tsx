import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { story } from "@/content/editorial";

/*
  Brand story / philosophy — editorial split layout.
  Image left, text right, with deliberate asymmetry and whitespace.
*/
export function BrandStory() {
  return (
    <section id="story" className="border-t border-line py-section">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6 lg:col-span-5">
            <Media
              image={story.image}
              aspect="portrait"
              sizes="(min-width: 768px) 42vw, 100vw"
            />
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-6 md:col-start-8 lg:col-span-6 lg:col-start-7">
            <Eyebrow withRule>{story.eyebrow}</Eyebrow>
            <h2 className="font-display mt-5 text-3xl font-light leading-[1.08] tracking-[-0.015em] text-ink sm:text-4xl">
              {story.title}
            </h2>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-stone">
              {story.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {story.cta && (
              <a
                href={story.cta.href}
                className="group mt-9 inline-flex items-center gap-2 text-eyebrow text-ink transition-colors hover:text-clay"
              >
                {story.cta.label}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
