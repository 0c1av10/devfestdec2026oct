"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
const isPaused = () => document.documentElement.dataset.marquee === "paused";
const runningOnServer = () => false;

export function MarqueeToggle() {
  const paused = useSyncExternalStore(subscribe, isPaused, runningOnServer);
  return (
    <button
      type="button"
      className="marquee-toggle shrink-0 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-sm font-medium"
      aria-pressed={paused}
      onClick={() => {
        if (paused) delete document.documentElement.dataset.marquee;
        else document.documentElement.dataset.marquee = "paused";
        listeners.forEach((notify) => notify());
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
