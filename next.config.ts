import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true, // Helps identify potential issues in development
  // swcMinify: true,       // Improves build performance
  experimental: {
    appDir: true,        // Enable the `app` directory if not already active
  },
  async redirects() {
    return [
      {
        source: "/about",
        destination: "/pages/about",
        permanent: true, // Set true if the redirect should never change
      }, 
    ];
  },
  async rewrites() {
    return [
      // {
      //   source: "/about",
      //   destination: "/pages/about",
      // },
    ];
  },
};

export default nextConfig;
