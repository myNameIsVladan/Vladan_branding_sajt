"use client";

/*
  S.04 (plan-animacija.md): dok se normalno skroluje, linija toka se crta; kad stigne do čvora, čvor se upali
  i iskoči mali prikaz interfejsa. Na skrol nagore se gase. Bez JS-a i uz „smanji pokrete“ sve je upaljeno.
*/
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { whenNear } from "@/lib/near";

export function HowMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const root = anchor.current?.closest<HTMLElement>(".how");
    if (!root) return;
    const list = root.querySelector<HTMLElement>(".steps4")!;
    const items = [...list.querySelectorAll<HTMLElement>(".s4")];
    const line = list.querySelector<HTMLElement>(".flowline")!;
    const tryBtn = root.querySelector<HTMLElement>(".try");
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", (context) => {
      const stop = whenNear(list, () => context.add(() => {
        root.classList.add("m-flow");
        let marks: number[] = [];
        const measure = () => {
          // položaj čvora duž linije, 0–1 (vodoravno na desktopu, uspravno na telefonu)
          const vertical = down();
          marks = items.map((li) => (vertical ? li.offsetTop / Math.max(1, items[items.length - 1].offsetTop) : li.offsetLeft / Math.max(1, items[items.length - 1].offsetLeft)));
        };
        const down = () => items[1].offsetTop > items[0].offsetTop + 10;
        const draw = (p: number) => {
          line.style.transform = `${down() ? "scaleY" : "scaleX"}(${p.toFixed(3)})`;
          items.forEach((li, i) => li.classList.toggle("m-lit", p > 0.001 && p >= marks[i] * 0.97));
          tryBtn?.classList.toggle("m-lit", p >= 0.97);
        };
        measure();
        draw(0);
        ScrollTrigger.create({
          trigger: list,
          start: "top 70%",
          end: () => (down() ? "bottom 60%" : "top 35%"),
          onUpdate: (s) => draw(s.progress),
          onRefresh: (s) => {
            measure();
            draw(s.progress);
          },
        });
      }));
      return () => {
        stop();
        root.classList.remove("m-flow");
        items.forEach((li) => li.classList.remove("m-lit"));
        tryBtn?.classList.remove("m-lit");
        line.style.transform = "";
      };
    });
  });

  return <span ref={anchor} hidden />;
}
