import type { NextConfig } from "next";

// Version 1 is a fully static site: `next build` writes plain files to out/.
// Cache Components isn't supported with static export, so it stays off.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
