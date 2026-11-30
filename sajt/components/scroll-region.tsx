"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Red koji se prevlači mora moći i tastaturom (strelicama). Kad sve staje, nema zaustavljanja na Tab. */
export function ScrollRegion({ className, label, children }: { className: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const check = () => {
      const scrolls = getComputedStyle(el).overflowX === "auto" && el.scrollWidth > el.clientWidth + 1;
      if (scrolls) el.tabIndex = 0;
      else el.removeAttribute("tabindex");
    };
    const watch = new ResizeObserver(check);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} role="group" aria-label={label}>
      {children}
    </div>
  );
}
