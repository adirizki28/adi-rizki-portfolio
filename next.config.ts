import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Unoptimized images ensure clean rendering on both Hostinger VPS/Node and static exports
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
