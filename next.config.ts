import type { NextConfig } from "next";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
let apiRemote: { protocol: "http" | "https"; hostname: string; port?: string } = {
  protocol: "http",
  hostname: "localhost",
  port: "8000",
};
try {
  const u = new URL(apiUrl);
  apiRemote = {
    protocol: u.protocol === "https:" ? "https" : "http",
    hostname: u.hostname,
    ...(u.port ? { port: u.port } : {}),
  };
} catch {}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      apiRemote,
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
    ],
  },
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
