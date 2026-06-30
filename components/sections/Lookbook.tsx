import { Media } from "@/components/ui/Media";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { lookbook } from "@/content/editorial";

/*
  Lookbook — cinematic, full-width dark-section editorial feature.
  This is the brief's required dark variant (ink ground, bone text).
*/
export function Lookbook() {
  return (
    <section id="lookbook" className="relative bg-ink text-bone">
      {/* Full-bleed image */}
      <div className="relative h-[70vh] min-h-[460px] w-full overflow-hidden">
        <Media image={lookbook.image} aspect="editorial" sizes="100vw" className="h-full" />
        <div aria-hidden className="absolute inset-0 bg-ink/40" />

        <div className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col justify-end px-5 pb-14 sm:px-8 lg:px-12 lg:pb-20">
          <Reveal className="max-w-xl">
            <Eyebrow withRule className="text-bone/80">
              {lookbook.eyebrow}
            </Eyebrow>
            <h2 className="font-display mt-5 text-4xl font-light leading-[1] tracking-[-0.02em] sm:text-5xl">
              {lookbook.title}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-bone/85">
              {lookbook.caption}
            </p>
            <a
              href={lookbook.ctaHref}
              className="group mt-8 inline-flex items-center gap-3 border border-bone/40 px-7 py-3.5 text-eyebrow text-bone transition-colors duration-300 hover:bg-bone hover:text-ink"
            >
              {lookbook.ctaLabel}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
