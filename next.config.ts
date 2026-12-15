// Next.js settings: a static export for GitHub Pages, so there is no server to run.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,

  // Writes so/index.html, so GitHub Pages serves the Somali page at /so/.
  trailingSlash: true,

  // GitHub Pages can't run the image optimiser, so next/image serves each file as it is.
  images: { unoptimized: true },

  // Two root layouts, one per language, leave no single layout for the 404 page to sit in.
  experimental: { globalNotFound: true },
};

export default nextConfig;
