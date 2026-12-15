import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  env: {
    NEXT_PUBLIC_APP_BASE_URL: process.env.APP_BASE_URL,
  },
};

export default nextConfig;