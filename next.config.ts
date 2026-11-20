import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "www.onemap.gov.sg",
      },
    ],
  },
};

export default nextConfig;
