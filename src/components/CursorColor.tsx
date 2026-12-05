"use client";

import { useEffect } from "react";

const COLORS = ["blue", "red", "yellow", "green"] as const;
const INTERVAL_MS = 4000;

/** Cycles the cursor through the Google colors; static blue on touch screens or with reduced motion. */
export function CursorColor() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % COLORS.length;
      root.dataset.cursor = COLORS[i];
    }, INTERVAL_MS);
    return () => {
      clearInterval(id);
      delete root.dataset.cursor;
    };
  }, []);
  return null;
}
