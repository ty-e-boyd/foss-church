import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@foss-church/ui", "@foss-church/validators"],
};

export default nextConfig;
