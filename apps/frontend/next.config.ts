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
const mediaUrl = process.env.NEXT_PUBLIC_MEDIA_URL || process.env.AWS_PUBLIC_URL || "";

function hostnamesFromEnv(...values: Array<string | undefined>) {
  const hostnames = new Set<string>();

  for (const value of values) {
    if (!value?.trim()) continue;

    try {
      hostnames.add(new URL(value).hostname);
    } catch {
      // ignore invalid URL env values
    }
  }

  return hostnames;
}

function remotePattern(hostname: string, protocol: "http" | "https" = "https") {
  return { protocol, hostname };
}

const imageHostnames = hostnamesFromEnv(strapiUrl, mediaUrl, "https://cms.ijefcorp.test", "https://s3.ijefcorp.test", "https://cms.ijefcorp.id", "https://s3.ijefcorp.id");

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  images: {
    // Local Docker uses mkcert; Node in the container cannot verify that CA for `/_next/image`.
    unoptimized: process.env.NEXT_IMAGE_UNOPTIMIZED === "true",
    remotePatterns: [
      ...Array.from(imageHostnames).flatMap((hostname) => [
        remotePattern(hostname, "https"),
        remotePattern(hostname, "http"),
      ]),
      remotePattern("localhost", "http"),
      { protocol: "http", hostname: "localhost", port: "9000" },
      { protocol: "http", hostname: "127.0.0.1", port: "9000" },
      remotePattern("*.r2.cloudflarestorage.com", "https"),
      remotePattern("images.unsplash.com", "https"),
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
