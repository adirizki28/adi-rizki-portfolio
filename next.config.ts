import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Unoptimized images ensure clean rendering on both Hostinger VPS/Node and static exports
  images: {
    unoptimized: true,
  },
  // Required for Hostinger build sandbox where loopback TCP between Turbopack & child processes is blocked
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
