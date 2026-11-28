import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow dev HMR from other devices on the local network
  allowedDevOrigins: ["192.168.0.171"],

  // Tailwind v4 + Turbopack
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
