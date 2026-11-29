import Script from "next/script";
import { ANALYTICS } from "@/lib/site";

/** Umami skripta: učitava se poslije stranice, ne pravi kolačiće i ne usporava prvi prikaz. */
export function Analytics() {
  if (!ANALYTICS.websiteId) return null;
  return (
    <Script
      src={ANALYTICS.src}
      data-website-id={ANALYTICS.websiteId}
      data-domains={ANALYTICS.domains}
      strategy="afterInteractive"
    />
  );
}
