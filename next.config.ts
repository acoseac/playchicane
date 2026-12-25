import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  trailingSlash: true,
  // The online series is not in version 1 of the game. Its pages were listed
  // in search and linked to, so they lead home rather than nowhere. Temporary
  // on purpose: they may come back at the same addresses.
  async redirects() {
    return [
      { source: "/series", destination: "/", permanent: false },
      { source: "/series/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
