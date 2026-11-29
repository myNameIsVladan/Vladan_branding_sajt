"use client";

// Probna stranica: po jedna komponenta iz svake biblioteke (React Bits, Aceternity UI, Shaders).
// Služi samo za provjeru da sve radi zajedno; ne ide na pravi sajt.
import BlurText from "@/components/BlurText";
import { Spotlight } from "@/components/ui/spotlight-new";
import { Shader, LinearGradient, CursorTrail } from "shaders/react";

export default function Lab() {
  return (
    <main className="min-h-screen bg-[#171A12] text-[#F3F1EB]">
      <section className="relative flex h-[60vh] items-center justify-center overflow-hidden">
        <Spotlight />
        <div className="relative z-10 text-center">
          <p className="mb-4 font-mono text-sm text-[#C6F432]">Aceternity UI · Spotlight</p>
          <BlurText
            text="Sajt + automatizacija"
            animateBy="words"
            direction="top"
            className="text-5xl font-bold md:text-7xl"
          />
          <p className="mt-4 font-mono text-sm text-[#C6F432]">React Bits · BlurText</p>
        </div>
      </section>

      <section className="px-6 pb-16">
        <p className="mb-3 font-mono text-sm text-[#C6F432]">Shaders · LinearGradient + CursorTrail (pomjeri miš)</p>
        <Shader className="h-80 w-full rounded-2xl">
          <LinearGradient colorA="#171A12" colorB="#C6F432" angle={45} colorSpace="oklch" />
          <CursorTrail />
        </Shader>
      </section>
    </main>
  );
}
