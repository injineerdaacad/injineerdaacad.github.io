// Next.js settings: a static export for GitHub Pages, so there is no server to run.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,

  // GitHub Pages can't run the image optimiser, so next/image serves each file as it is.
  images: { unoptimized: true },
};

export default nextConfig;
