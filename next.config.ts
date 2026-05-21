import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // This is often needed for proxy environments
    // serverActions: true,
  },
  // Allow the dev server to be accessed via proxy
  images: {
    unoptimized: true,
  }
};

export default nextConfig;
