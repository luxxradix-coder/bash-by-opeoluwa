import Image from "next/image";
import type { ImageRef } from "@/lib/types";

const ASPECT: Record<string, string> = {
  portrait: "aspect-[3/4]",
  category: "aspect-[4/5]",
  editorial: "aspect-[16/9]",
  square: "aspect-square",
  // Hero fills its (absolutely-positioned) parent at every breakpoint —
  // no aspect-ratio, which would otherwise derive width from height.
  hero: "h-full w-full",
};

type MediaProps = {
  image: ImageRef;
  aspect?: keyof typeof ASPECT;
  /** Responsive `sizes` hint for next/image. */
  sizes?: string;
  /** Eager-load above-the-fold imagery (e.g. the hero). */
  priority?: boolean;
  /** Gentle zoom when an ancestor `.group` is hovered. */
  zoomOnHover?: boolean;
  className?: string;
};

/*
  Consistent image frame built on next/image (`fill` + object-cover),
  fixed aspect ratios so there is no layout shift. All imagery routes
  through here so swapping placeholders for real photography is uniform.
*/
export function Media({
  image,
  aspect = "portrait",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  zoomOnHover = false,
  className = "",
}: MediaProps) {
  return (
    <div className={`relative overflow-hidden bg-line/40 ${ASPECT[aspect]} ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${
          zoomOnHover
            ? "transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            : ""
        }`}
      />
    </div>
  );
}
