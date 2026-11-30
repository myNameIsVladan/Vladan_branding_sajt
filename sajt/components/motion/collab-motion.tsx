"use client";

/*
  S.05 Saradnja: linija se puni dok se skroluje (vodoravno na računaru, uspravno na telefonu). Kad stigne do
  koraka, krug se upali i otkrije se njegov tekst; na skrol nagore se gasi, isto kao S.04.
  Ranije se odigravalo jednom, po satu: pri bržem skrolu koraci su ulazili van ekrana i animacija se nije vidjela.
  Po skrolu se mijenjaju samo transform tri dijela linije i klasa koraka; mjeri se samo pri refresh-u.
  Bez JS-a i uz „smanji pokrete“ sve je vidljivo.
*/
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { whenNear } from "@/lib/near";

export function CollabMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const list = anchor.current?.closest<HTMLElement>(".collab")?.querySelector<HTMLElement>(".steps");
    if (!list) return;
    const items = [...list.querySelectorAll<HTMLElement>(".step")];
    const segments = items.map((li) => li.querySelector<HTMLElement>(".seg"));
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", (context) => {
      const stop = whenNear(list, () => context.add(() => {
        list.classList.add("m-flow");
        const down = () => items[1].offsetTop > items[0].offsetTop + 10;
        let vertical = false;
        let marks: number[] = [];
        const measure = () => {
          vertical = down();
          const at = (li: HTMLElement) => (vertical ? li.offsetTop : li.offsetLeft);
          const first = at(items[0]);
          const length = Math.max(1, at(items[items.length - 1]) - first);
          marks = items.map((li) => (at(li) - first) / length);
        };
        const draw = (p: number) => {
          segments.forEach((seg, i) => {
            if (!seg || i === items.length - 1) return;
            const fill = Math.min(1, Math.max(0, (p - marks[i]) / (marks[i + 1] - marks[i])));
            seg.style.transform = `${vertical ? "scaleY" : "scaleX"}(${fill.toFixed(3)})`;
          });
          items.forEach((li, i) => li.classList.toggle("m-lit", p > 0.001 && p >= marks[i] * 0.97));
        };
        measure();
        draw(0);
        ScrollTrigger.create({
          trigger: list,
          // telefon: vrh linije prati visinu na 72 % ekrana; računar: od ulaska koraka do gornje trećine
          start: () => (down() ? "top 72%" : "top 80%"),
          end: () => (down() ? `+=${Math.max(1, items[items.length - 1].offsetTop - items[0].offsetTop)}` : "top 30%"),
          invalidateOnRefresh: true,
          onUpdate: (s) => draw(s.progress),
          onRefresh: (s) => {
            measure();
            draw(s.progress);
          },
        });
      }));
      return () => {
        stop();
        list.classList.remove("m-flow");
        items.forEach((li) => li.classList.remove("m-lit"));
        segments.forEach((seg) => seg && (seg.style.transform = ""));
      };
    });
  });

  return <span ref={anchor} hidden />;
}
