import type { NextConfig } from "next";

const CMS = process.env.CMS_URL || "http://cms:1337";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  // Uploads are big PNGs. Serve resized WebP copies instead; the optimizer caches them for a year.
  images: { formats: ["image/webp"], minimumCacheTTL: 31536000, qualities: [75] },
  // Keep visited pages in the browser's router cache so going back to one is instant
  // instead of waiting on the server again. (Strapi data is cached server-side for 60s as well.)
  experimental: { staleTimes: { dynamic: 300, static: 300 } },
  async headers() {
    // Uploaded files have unique hashed names, so browsers can keep them for a year.
    return [{ source: "/uploads/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      { source: "/:locale(en|ne)/projects", destination: "/:locale/services#projects", permanent: true },
    ];
  },
  async rewrites() {
    // Strapi uploads are served from the same domain, so no extra host is needed.
    return [{ source: "/uploads/:path*", destination: `${CMS}/uploads/:path*` }];
  },
};

export default nextConfig;
