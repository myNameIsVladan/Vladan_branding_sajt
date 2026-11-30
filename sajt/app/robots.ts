import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

// Probna adresa je za pretraživače zatvorena zaglavljem X-Robots-Tag u Caddyju (server/caddy/Caddyfile).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/odgovor"] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
