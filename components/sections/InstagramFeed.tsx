import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { instagram } from "@/content/editorial";
import { siteConfig } from "@/content/site";

/*
  Instagram / social feed — responsive grid of square posts.
  TODO: replace static images with a real feed (Instagram Graph API
  or a service like Behold/EmbedSocial) and live post permalinks.
*/
export function InstagramFeed() {
  const instagramUrl = siteConfig.socials.find((s) => s.label === "Instagram")?.href ?? "#";

  return (
    <section id="instagram" className="border-t border-line py-section">
      <Container>
        <SectionHeading
          eyebrow="@bashbyopeoluwa"
          title="Follow the atelier"
          link={{ label: "Follow on Instagram", href: instagramUrl }}
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {instagram.map((post, i) => (
            <Reveal key={post.id} delay={(i % 6) * 0.06}>
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden"
                aria-label="View post on Instagram"
              >
                <Media
                  image={post.image}
                  aspect="square"
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  zoomOnHover
                />
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
