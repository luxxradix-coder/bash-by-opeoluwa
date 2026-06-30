import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { categories } from "@/content/editorial";

/*
  Shop by category — bold image tiles linking to category pages.
  TODO: point hrefs at real /collections routes.
*/
export function ShopByCategory() {
  return (
    <section id="categories" className="bg-bone py-section">
      <Container>
        <SectionHeading eyebrow="Shop by Category" title="Find your edit" />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-7">
          {categories.map((category, i) => (
            <Reveal key={category.id} delay={i * 0.1}>
              <Link href={category.href} className="group block">
                <div className="relative overflow-hidden">
                  <Media
                    image={category.image}
                    aspect="category"
                    sizes="(min-width: 640px) 31vw, 100vw"
                    zoomOnHover
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-2xl text-bone">{category.name}</h3>
                    <p className="mt-1 max-w-[22ch] text-sm text-bone/80">{category.blurb}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-eyebrow text-bone">
                      Explore
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
