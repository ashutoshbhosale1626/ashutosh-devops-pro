
import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  ...(isProduction && {
    output: "export",
    basePath: "/ashutosh-devops-pro",
  }),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
