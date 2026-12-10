import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pupexports.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/shop/quality-diaries",
        destination: "/diaries",
        permanent: true,
      },
      {
        source: "/shop/quality-diaries/:path*",
        destination: "/diaries",
        permanent: true,
      },
      {
        source: "/customised-diaries",
        destination: "/diaries",
        permanent: true,
      },
      {
        source: "/corporate-diaries",
        destination: "/diaries",
        permanent: true,
      },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
