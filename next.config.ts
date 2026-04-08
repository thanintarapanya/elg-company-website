import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow Next.js <Image> to optimise images from these origins
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    // Serve modern formats (avif first, then webp) for smaller payloads
    formats: ["image/avif", "image/webp"],
    // Keep optimised images cached for 30 days
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  // Compress all responses with gzip/brotli
  compress: true,

  // Strict power-ups: remove X-Powered-By header (minor security + cleanliness)
  poweredByHeader: false,
};

export default nextConfig;
