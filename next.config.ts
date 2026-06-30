import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Our placeholder photography ships as local SVGs. Vector files are
    // passed through rather than raster-optimised. When real (raster)
    // photography replaces them, optimisation kicks in automatically.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    // Required in Next 16 when non-default quality values are used.
    qualities: [50, 75, 90, 100],
    // When real photography is hosted on a CDN (e.g. Sanity, Shopify),
    // add the host here:
    // remotePatterns: [{ protocol: "https", hostname: "cdn.example.com" }],
  },
};

export default nextConfig;
