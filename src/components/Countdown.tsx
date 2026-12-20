"use client";

import { useSyncExternalStore } from "react";

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
const currentSecond = () => Math.floor(Date.now() / 1000) * 1000;
const noClockOnServer = () => null;

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { días: Math.floor(s / 86400), horas: Math.floor((s % 86400) / 3600), min: Math.floor((s % 3600) / 60), seg: s % 60 };
}

export function Countdown({ startsAt, endsAt }: { startsAt: string; endsAt: string }) {
  const now = useSyncExternalStore<number | null>(subscribe, currentSecond, noClockOnServer);

  const start = new Date(startsAt).getTime();
  const end = new Date(endsAt).getTime();

  if (now !== null && now >= end) return <p className="text-lg">DevFest Caracas 2026 ya terminó. ¡Gracias por acompañarnos!</p>;
  if (now !== null && now >= start) return <p className="text-lg font-medium">DevFest Caracas 2026 está en curso.</p>;

  const p = parts(now === null ? start - new Date("2026-12-01T00:00:00-04:00").getTime() : start - now);
  return (
    <div role="timer" aria-label="Cuenta regresiva para DevFest Caracas 2026" className="flex flex-wrap gap-2">
      {Object.entries(p).map(([label, value]) => (
        <div key={label} className="min-w-[4.5rem] rounded-2xl border-2 border-ink bg-white px-3 py-2 text-center">
          <span className="block font-mono text-2xl tabular-nums sm:text-3xl" suppressHydrationWarning>
            {now === null ? "--" : String(value).padStart(2, "0")}
          </span>
          <span className="text-xs text-muted">{label}</span>
        </div>
      ))}
    </div>
  );
}
