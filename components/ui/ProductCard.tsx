import Link from "next/link";
import { Media } from "./Media";
import { formatNGN, formatUSD } from "@/lib/format";
import type { Product } from "@/lib/types";

/*
  Product card with a quiet hover state:
  - hover image cross-fades in (if provided)
  - a "View" affordance fades up
  The whole card is a single link for an accessible target.
  TODO: point href at the real product route / open quick-view.
*/
export function ProductCard({
  product,
  sizes,
}: {
  product: Product;
  sizes?: string;
}) {
  return (
    <article className="group relative">
      <Link
        href={`/shop/${product.id}`}
        className="block"
        aria-label={`${product.name}, ${formatNGN(product.priceNGN)}`}
      >
        <div className="relative overflow-hidden">
          <Media image={product.image} aspect="portrait" sizes={sizes} zoomOnHover />

          {product.hoverImage && (
            <div className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100">
              <Media image={product.hoverImage} aspect="portrait" sizes={sizes} />
            </div>
          )}

          {product.tag && (
            <span className="absolute left-3 top-3 z-10 bg-bone/85 px-2.5 py-1 text-eyebrow text-ink backdrop-blur-sm">
              {product.tag}
            </span>
          )}

          {/* Quick view affordance */}
          <span className="absolute inset-x-3 bottom-3 z-10 translate-y-2 bg-ink/85 py-2.5 text-center text-eyebrow text-bone opacity-0 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
            View
          </span>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-lg leading-snug text-ink">{product.name}</h3>
        </div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-sm text-ink">{formatNGN(product.priceNGN)}</span>
          <span className="text-xs text-stone">/ {formatUSD(product.priceUSD)}</span>
        </div>
      </Link>
    </article>
  );
}
