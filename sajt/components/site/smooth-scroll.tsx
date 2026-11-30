"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { setLenis } from "@/lib/lenis";

/**
 * Glatki skrol (Lenis) povezan sa ScrollTriggerom. Ne pokreće se uz „smanji pokrete“, a dodir ostaje prirodan.
 * Radi od prve sličice na svom koraku; kad stigne GSAP (učitava se poslije prvog prikaza), prelazi na njegov sat,
 * da skrol i animacije idu u istoj sličici. Vrijeme je u oba slučaja performance.now(), pa prelaz nema skoka.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, syncTouch: false, anchors: { offset: -64, duration: 1.2 } });
    setLenis(lenis);
    let raf = requestAnimationFrame(function loop() {
      lenis.raf(performance.now());
      raf = requestAnimationFrame(loop);
    });
    let stop = () => cancelAnimationFrame(raf);
    let dead = false;
    import("@/lib/gsap").then(({ gsap, ScrollTrigger }) => {
      if (dead) return;
      cancelAnimationFrame(raf);
      lenis.on("scroll", ScrollTrigger.update);
      const tick = () => lenis.raf(performance.now());
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      stop = () => gsap.ticker.remove(tick);
    });
    return () => {
      dead = true;
      stop();
      lenis.destroy();
      setLenis(null);
    };
  }, []);
  return null;
}
