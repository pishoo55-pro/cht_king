import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No output: "export" — Vercel handles SSR natively
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
