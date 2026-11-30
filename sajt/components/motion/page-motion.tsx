"use client";

/*
  Zajedničke animacije jedne stranice (dizajn/plan-animacija.md, 3–5). Stavlja se kao posljednje dijete <main>.
  - Bez JS-a i uz „smanji pokrete“ sve je odmah vidljivo: početna stanja postavlja samo GSAP.
  - Svi upiti idu kroz svoj <main>, jer Next drži prethodne stranice sakrivene u DOM-u.
  - Mijenjaju se samo transform, opacity i clip-path.
*/
import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, D, ST } from "@/lib/gsap";
import { alignToHash } from "@/lib/anchor";
import "./motion.css";

const HEADINGS = "h2.h2, .fit-big, .cs-hero h1, .pv-hero h1, .e404 h1";
const BLOCKS = [
  ".collab .sub", ".collab .together > div",
  ".hermes .intro", ".hermes .more", ".hermes .editor", ".hermes .chief",
  ".about .text p", ".about .facts", ".fit .fit-sub", ".fit .fit-cols > div", ".fit .fit-cta",
  ".faq .cols > div", ".contact .sub", ".contact .quiz", ".contact .whatnext",
  ".study .cs-hero .lead", ".study .cs-meta > *", ".study .big", ".study .sub-p", ".study .dec", ".study .detail",
  ".study .measure > div", ".study .flow .st", ".study .phs", ".study .cs-cta .row", ".study .aw-card", ".legal article section",
].join(",");
const SHOTS = ".study .cs-visual .browser, .study .show-grid .browser, .study .phone-pair .ph, .study .dark-block .show-grid .editor";
const TIGHT = ".hermes .agent, .study .tree .node";
const START = "top 85%";
/** S.05: razmak između koraka, usklađen sa linijom (1,4 s preko četiri koraka). */
const STEP_GAP = 0.35;
const DESKTOP = "(min-width: 861px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const MOTION = "(prefers-reduced-motion: no-preference)";

/** Elementi u istom redu ulaze jedan za drugim; na telefonu je svaki u svom redu, pa ne čeka. */
function rowDelay(el: HTMLElement, step: number) {
  let n = 0;
  for (let p = el.previousElementSibling as HTMLElement | null; p && p.offsetTop === el.offsetTop; p = p.previousElementSibling as HTMLElement | null) n++;
  return n * step;
}

export function PageMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const root = anchor.current?.parentElement;
    if (!root) return;
    const all = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(root.querySelectorAll(sel));
    const mm = gsap.matchMedia();

    mm.add(MOTION, () => {
      const splits = all(HEADINGS).map((h) =>
        SplitText.create(h, {
          type: "lines", mask: "lines", linesClass: "m-line", autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 105, duration: D.reveal, ease: "out", stagger: ST.base, scrollTrigger: { trigger: h, start: START, once: true } }),
        }),
      );

      const enter = (el: HTMLElement, step: number) =>
        gsap.from(el, {
          y: 24, opacity: 0, duration: D.reveal, ease: "out", delay: rowDelay(el, step), clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: START, once: true },
        });
      all(BLOCKS).forEach((el) => enter(el, ST.base));
      all(TIGHT).forEach((el) => {
        // istaknuti agent kasni još malo, da se primijeti
        const tween = enter(el, ST.tight);
        if (el.matches(".hot")) tween.delay(tween.delay() + 0.2);
      });

      all(SHOTS).forEach((el) =>
        gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: D.reveal, ease: "out", clearProps: "clipPath",
          scrollTrigger: { trigger: el, start: START, once: true },
        }),
      );

      // S.05: jednom. Na desktopu linija putuje, a svaki korak se pojavi kad ona stigne do njega. Okida se tek
      // kad su koraci dobrano u ekranu, inače se sve odigra uz donju ivicu i ne primijeti se.
      all(".collab .steps").forEach((el) => {
        const steps = [...el.children] as HTMLElement[];
        if (steps[1].offsetTop > steps[0].offsetTop + 10) {
          steps.forEach((s) => enter(s, 0)); // telefon: koraci su jedan ispod drugog
          return;
        }
        el.classList.add("m-wait");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 65%", once: true, onEnter: () => el.classList.add("m-in") },
        });
        steps.forEach((s, i) => {
          const at = i * STEP_GAP;
          tl.from(s, { y: 32, opacity: 0, duration: D.reveal, ease: "out", clearProps: "transform,opacity" }, at)
            .from(s.querySelector(".num"), { scale: 0.6, duration: 0.5, ease: "out", clearProps: "transform" }, at);
        });
      });

      // /hermes: žice dijagrama se iscrtaju jednom
      all<SVGSVGElement>(".study .wires").forEach((el) =>
        gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "out", clearProps: "clipPath",
          scrollTrigger: { trigger: el, start: START, once: true },
        }),
      );

      // /hermes: koraci toka zadatka se pale redom dok se skroluje
      all(".study .pipeline ol").forEach((list) => {
        const items = [...list.children] as HTMLElement[];
        const light = (p: number) => items.forEach((li, i) => li.classList.toggle("m-off", i >= Math.ceil(p * items.length)));
        light(0);
        ScrollTrigger.create({ trigger: list, start: "top 85%", end: "top 45%", onUpdate: (s) => light(s.progress), onRefresh: (s) => light(s.progress) });
      });

      // /hermes: „Moj dan“, vertikalna linija prati skrol
      all(".study .day").forEach((el) => {
        el.classList.add("m-track");
        gsap.fromTo(el.querySelector(".day-line"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 60%", scrub: true } });
      });

      return () => {
        splits.forEach((s) => s.revert());
        all(".m-wait, .m-track, .m-off").forEach((el) => el.classList.remove("m-wait", "m-in", "m-track", "m-off"));
      };
    });

    // S.08: fotografije kolaža blago kasne za skrolom, svaka drugom brzinom
    mm.add(`${DESKTOP} and (min-width: 1181px)`, () => {
      const about = root.querySelector(".about");
      if (!about) return;
      const drift = [[-4, 4], [-2, 6], [-3, 3], [-4, 6], [-1, 5]];
      all(".about .ph-card").forEach((card, i) =>
        gsap.fromTo(card, { yPercent: drift[i % 5][0] }, {
          yPercent: drift[i % 5][1], ease: "none", scrollTrigger: { trigger: about, start: "top bottom", end: "bottom top", scrub: true },
        }),
      );
    });

    // Sve kačenja su napravljena (djeca prije ovoga): poredati ih i izmjeriti pragove.
    // Adresa sa sidrom (npr. /#kontakt) se poslije toga ponovo poravna, jer kačenja produže stranicu.
    const frame = requestAnimationFrame(alignToHash);
    // slike koje stignu kasnije pomjeraju pragove
    let height = root.offsetHeight, timer = 0;
    const watch = new ResizeObserver(() => {
      if (Math.abs(root.offsetHeight - height) < 4) return;
      height = root.offsetHeight;
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    watch.observe(root);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      watch.disconnect();
    };
  });

  return <span ref={anchor} hidden />;
}
