import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Move it here, directly on the root config object
  allowedDevOrigins: ["192.168.1.4", "localhost:3000"],

  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
