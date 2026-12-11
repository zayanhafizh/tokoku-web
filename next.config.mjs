import { readFileSync } from "node:fs";

const { version } = JSON.parse(
  readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);
const envAppVersion = process.env.NEXT_PUBLIC_APP_VERSION?.trim();
const appVersion =
  envAppVersion && !envAppVersion.startsWith("$") ? envAppVersion : version;

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: process.env.CI ? undefined : "standalone",
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
    ];
  },
  env: {
    NEXT_PUBLIC_APP_VERSION: appVersion,
  },
  experimental: {
    optimizePackageImports: ["@mantine/core", "@mantine/hooks"],
  },
};

export default nextConfig;
