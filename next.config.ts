import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repoName = "ironpulse-gym";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isProd ? `/${repoName}` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;