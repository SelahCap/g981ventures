import type { NextConfig } from "next";

// Fully static export: the site is plain HTML/CSS with minimal JS.
// Security headers live in vercel.json because static exports cannot set them.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
