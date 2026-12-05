"use client";

import { useEffect, useState, type ReactNode } from "react";

export function MarqueeToggle() {
  const [paused, setPaused] = useState(false);
  useEffect(() => setPaused(document.documentElement.dataset.marquee === "paused"), []);
  return (
    <button
      type="button"
      className="marquee-toggle shrink-0 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-sm font-medium"
      aria-pressed={paused}
      onClick={() => {
        const next = !paused;
        setPaused(next);
        if (next) document.documentElement.dataset.marquee = "paused";
        else delete document.documentElement.dataset.marquee;
      }}
    >
      {paused ? "Reanudar animación" : "Pausar animación"}
    </button>
  );
}

export function MarqueeTrack({ children, duration = 28, label }: { children: ReactNode; duration?: number; label?: string }) {
  return (
    <div className="marquee-wrap overflow-hidden">
      <div className="marquee" style={{ ["--dur" as string]: `${duration}s` }}>
        <ul className="flex shrink-0 items-center" aria-label={label}>
          {children}
        </ul>
        <ul className="marquee-dup flex shrink-0 items-center" aria-hidden="true">
          {children}
        </ul>
      </div>
    </div>
  );
}
