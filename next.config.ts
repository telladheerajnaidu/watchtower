import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/watchtower",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
