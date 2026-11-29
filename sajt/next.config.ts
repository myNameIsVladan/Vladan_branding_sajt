import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Za Docker: build pravi .next/standalone sa server.js i samo potrebnim paketima (server/README.md)
  output: "standalone",
  // lokalni pregled sa telefona na istoj Wi-Fi mreži (samo za razvoj)
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");
// MDX: tekstovi studija slučaja (content/studije/<jezik>/<studija>.mdx)
const withMDX = createMDX();
export default withNextIntl(withMDX(nextConfig));
