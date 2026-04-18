import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for the Dockerfile COPY of `.next/standalone` and `server.js`
  output: "standalone",
};

export default nextConfig;
