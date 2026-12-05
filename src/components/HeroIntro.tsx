"use client";

import { useLayoutEffect } from "react";
import { INTRO_KEY } from "@/lib/intro";

const DURATION_MS = 2400;

const DOTS = [
  "intro-dot--stripe left-0 top-0 -translate-x-1/2 -translate-y-1/2 [--dx:-70px] [--dy:-70px]",
  "intro-dot--stripe right-0 top-0 translate-x-1/3 -translate-y-1/2 [--dx:70px] [--dy:-70px]",
  "intro-dot--stripe bottom-0 left-0 -translate-x-1/3 translate-y-1/2 [--dx:-70px] [--dy:70px]",
  "intro-dot--stripe bottom-0 right-0 translate-x-1/2 translate-y-1/2 [--dx:70px] [--dy:70px]",
  "intro-dot--half right-0 top-[6%] translate-x-1/2 bg-[#EA4335] [--dx:70px] [--dy:0px]",
  "bottom-[6%] left-0 -translate-x-1/2 bg-[#4285F4] [--dx:-70px] [--dy:0px]",
];

function end() {
  delete document.documentElement.dataset.intro;
}

/** One-time logo intro over the home hero; CSS-driven so it never blocks content past ~2.4 s. */
export function HeroIntro() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    // Client-side navigation to Inicio skips the inline boot script, so start the intro here.
    if (root.dataset.intro !== "play") {
      try {
        if (sessionStorage.getItem(INTRO_KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        return;
      }
      root.dataset.intro = "play";
    }
    const id = setTimeout(end, DURATION_MS);
    return () => clearTimeout(id);
  }, []);

  return (
      <div className="intro fixed inset-0 z-[60] items-center justify-center overflow-hidden bg-white">
        {DOTS.map((cls, i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{ animationDelay: `${i * 60}ms` }}
            className={`intro-dot absolute size-[clamp(7rem,22vw,15rem)] rounded-full ${cls}`}
          />
        ))}
        <div aria-hidden="true" className="intro-logo flex items-center gap-3 px-6 sm:gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/gdg-logo.svg" alt="" width={312} height={196} className="h-auto w-[clamp(3.5rem,12vw,6.5rem)]" />
          <span className="leading-tight">
            <span className="block text-[clamp(1.15rem,4.2vw,2.25rem)] text-[#3c4043]">Google Developer Group</span>
            <span className="block text-[clamp(0.95rem,3vw,1.6rem)] text-[#4285F4]">Caracas</span>
          </span>
        </div>
        <button type="button" onClick={end} className="btn btn-ghost absolute bottom-6 right-6 bg-white text-sm">
          Saltar intro
        </button>
      </div>
  );
}
