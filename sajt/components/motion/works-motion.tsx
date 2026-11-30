"use client";

/*
  S.06, veliki momenat 3 (plan-animacija.md).
  - Desktop: svaki rad se zakači; počinje kao kartica u sredini i na skrol se otvara do punog ekrana,
    a slika se istovremeno smanjuje (kao da se kamera odmiče). Tekst ulazi kad je rad otvoren.
  - Kursor „Pogledaj“ prati miša samo na radovima koji imaju link.
  - Telefon: bez kačenja, kartica se pri ulasku blago uveća. Uz „smanji pokrete“ obične kartice.
*/
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function WorksMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const root = anchor.current?.closest<HTMLElement>(".works-sec");
    if (!root) return;
    const works = [...root.querySelectorAll<HTMLElement>(".work")];
    const mm = gsap.matchMedia();

    mm.add("(min-width: 861px) and (min-height: 600px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      root.classList.add("m-full");
      const cleanups: (() => void)[] = [];
      works.forEach((work) => {
        const frame = work.querySelector<HTMLElement>(".frame")!;
        const img = frame.querySelector("img")!;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: work, start: "top top", end: "+=90%", pin: true, scrub: true,
            onUpdate: (s) => work.classList.toggle("m-open", s.progress > 0.82),
            onRefresh: (s) => work.classList.toggle("m-open", s.progress > 0.82),
          },
        });
        tl.fromTo(frame, { clipPath: "inset(18% 22% 18% 22% round 20px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.85 })
          .fromTo(img, { scale: 1.15 }, { scale: 1, duration: 0.85 }, 0)
          .to({}, { duration: 0.15 });
        // tastatura: link u zatvorenom radu mora biti vidljiv
        const focus = () => work.classList.add("m-open");
        work.addEventListener("focusin", focus);
        cleanups.push(() => work.removeEventListener("focusin", focus));

        const cursor = work.querySelector<HTMLElement>(".look");
        if (!cursor) return;
        const x = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3.out" });
        const y = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = work.getBoundingClientRect();
          x(e.clientX - r.left);
          y(e.clientY - r.top);
          // oznaka se skriva nad dugmadima, gdje bi smetala
          cursor.classList.toggle("on", !(e.target as Element).closest(".actions"));
        };
        const enter = (e: PointerEvent) => {
          const r = work.getBoundingClientRect();
          gsap.set(cursor, { x: e.clientX - r.left, y: e.clientY - r.top });
        };
        const leave = () => cursor.classList.remove("on");
        work.addEventListener("pointerenter", enter);
        work.addEventListener("pointermove", move);
        work.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          work.removeEventListener("pointerenter", enter);
          work.removeEventListener("pointermove", move);
          work.removeEventListener("pointerleave", leave);
        });
      });
      return () => {
        cleanups.forEach((f) => f());
        root.classList.remove("m-full");
        works.forEach((w) => w.classList.remove("m-open"));
      };
    });

    mm.add("(max-width: 860px) and (prefers-reduced-motion: no-preference)", () => {
      works.forEach((work) =>
        gsap.from(work, { scale: 0.96, duration: 0.6, ease: "out", clearProps: "transform", scrollTrigger: { trigger: work, start: "top 85%", once: true } }),
      );
    });
  });

  return <span ref={anchor} hidden />;
}
