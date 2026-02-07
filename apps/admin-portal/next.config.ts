import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  basePath: '/admin',
  reactCompiler: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
