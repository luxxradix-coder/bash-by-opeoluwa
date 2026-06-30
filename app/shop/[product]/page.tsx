import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { AddToBag } from "@/components/product/AddToBag";
import { allProducts, getProduct, getRelatedProducts } from "@/lib/catalog";
import { formatNGN, formatUSD } from "@/lib/format";
import { siteConfig } from "@/content/site";

type Params = { product: string };

const DEFAULT_SIZES = ["XS", "S", "M", "L", "XL"];
const DEFAULT_DETAILS = [
  "Designed and made in the Lagos atelier",
  "Cut and finished by hand in small runs",
  "Dry clean only",
];

const slugForCategory = (category: string) =>
  category.toLowerCase().replace(/\s+/g, "-");

export function generateStaticParams(): Params[] {
  return allProducts.map((p) => ({ product: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { product: id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Piece not found" };
  const description =
    product.description ??
    `${product.name} — architectural ${product.category.toLowerCase()} from Bash by Opeoluwa, made in Lagos.`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/shop/${product.id}` },
    openGraph: {
      title: `${product.name} · ${siteConfig.name}`,
      description,
      images: [{ url: product.image.src, alt: product.image.alt }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { product: id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const sizes = product.sizes ?? DEFAULT_SIZES;
  const details = product.details ?? DEFAULT_DETAILS;
  const description =
    product.description ??
    // TODO: replace generated fallback with real product copy.
    `A considered ${product.category.toLowerCase()} piece from the atelier — clean architectural lines, made to be worn and kept.`;
  const categorySlug = slugForCategory(product.category);

  // JSON-LD Product structured data.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: `${siteConfig.url}${product.image.src}`,
    description,
    brand: { "@type": "Brand", name: siteConfig.name },
    category: product.category,
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: product.priceNGN,
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/shop/${product.id}`,
    },
  };

  return (
    <>
      <Header forceSolid />
      <main id="main" className="pb-section pt-28 sm:pt-32">
        <Container>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-eyebrow text-stone">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/shop" className="transition-colors hover:text-clay">
                  Shop
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={`/collections/${categorySlug}`} className="transition-colors hover:text-clay">
                  {product.category}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-ink">{product.name}</li>
            </ol>
          </nav>

          {/* Main: gallery + info */}
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Gallery */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <Media
                image={product.image}
                aspect="portrait"
                priority
                sizes="(min-width: 1024px) 42vw, (min-width: 640px) 45vw, 100vw"
              />
              {product.hoverImage && (
                <Media
                  image={product.hoverImage}
                  aspect="portrait"
                  sizes="(min-width: 1024px) 42vw, (min-width: 640px) 45vw, 100vw"
                />
              )}
            </div>

            {/* Info (sticky on desktop) */}
            <div className="lg:py-6">
              <div className="lg:sticky lg:top-28">
                {product.tag && (
                  <span className="text-eyebrow text-clay">{product.tag}</span>
                )}
                <h1 className="font-display mt-3 text-4xl font-light leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">
                  {product.name}
                </h1>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-lg text-ink">{formatNGN(product.priceNGN)}</span>
                  <span className="text-sm text-stone">/ {formatUSD(product.priceUSD)}</span>
                </div>

                <p className="mt-6 max-w-prose text-base leading-relaxed text-stone">
                  {description}
                </p>

                <AddToBag productName={product.name} sizes={sizes} />

                {/* Details — native <details> accordions (accessible, no JS) */}
                <div className="mt-10 border-t border-line">
                  <details className="group border-b border-line py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-eyebrow text-ink">
                      Details &amp; Care
                      <span aria-hidden className="text-stone transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone">
                      {details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </details>
                  <details className="group border-b border-line py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-eyebrow text-ink">
                      Shipping &amp; Returns
                      <span aria-hidden className="text-stone transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 text-sm leading-relaxed text-stone">
                      {/* TODO: replace with real shipping/returns policy */}
                      Worldwide shipping from Lagos. Made-to-order pieces ship within 2–3
                      weeks. Returns accepted within 14 days on unworn, in-stock items.
                    </p>
                  </details>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-section">
            <Container>
              <SectionHeading
                eyebrow="More from the atelier"
                title="You may also like"
                link={{ label: "Shop all", href: "/shop" }}
              />
            </Container>
            <ProductGrid products={related} />
          </section>
        )}
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
