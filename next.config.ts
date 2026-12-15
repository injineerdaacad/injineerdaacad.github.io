// Next.js settings: a static export for GitHub Pages, so there is no server to run.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,

  // GitHub Pages can't run the image optimiser, and the site uses no next/image anyway.
  images: { unoptimized: true },
};

export default nextConfig;
