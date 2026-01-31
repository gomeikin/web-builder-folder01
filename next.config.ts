import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/web-builder-folder01",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
