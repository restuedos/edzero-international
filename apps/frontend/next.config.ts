import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
const strapiUrl =
  process.env.STRAPI_ADMIN_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  process.env.STRAPI_API_URL ||
  "http://localhost:1337";
const strapiOrigin = new URL(strapiUrl).origin;
const strapiHostname = new URL(strapiUrl).hostname;
const mediaUrl = process.env.NEXT_PUBLIC_MEDIA_URL || process.env.AWS_PUBLIC_URL || "";
const mediaHostname = mediaUrl ? new URL(mediaUrl).hostname : "";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: strapiHostname,
      },
      {
        protocol: "https",
        hostname: strapiHostname,
      },
      ...(mediaHostname
        ? [
            { protocol: "http" as const, hostname: mediaHostname },
            { protocol: "https" as const, hostname: mediaHostname },
          ]
        : []),
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "9000",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "9000",
      },
      {
        protocol: "https",
        hostname: "*.r2.cloudflarestorage.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: `frame-ancestors 'self' ${strapiOrigin}`,
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
