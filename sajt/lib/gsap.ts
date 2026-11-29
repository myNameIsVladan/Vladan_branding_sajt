"use client";

// Jedno mjesto za GSAP: dodaci i krivulje iz dizajn/plan-animacija.md (isti nazivi kao CSS tokeni).
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText, useGSAP);
  CustomEase.create("out", "0.23, 1, 0.32, 1");
  CustomEase.create("inOut", "0.77, 0, 0.175, 1");
  CustomEase.create("drawer", "0.32, 0.72, 0, 1");
}

/** Trajanja u sekundama (GSAP), ista kao --d-* u globals.css. */
export const D = { press: 0.12, hover: 0.18, ui: 0.24, panel: 0.45, open: 0.6, reveal: 0.8, intro: 1.1 } as const;
/** Razmak u grupi (stagger), isti kao --st-*. */
export const ST = { tight: 0.04, base: 0.06, hero: 0.12 } as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
