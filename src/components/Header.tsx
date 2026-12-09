"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/site";
import { Wordmark } from "./Wordmark";
import registration from "@/content/event.json";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="DevFest Caracas 2026, inicio" className="shrink-0">
          <Wordmark size="sm" location="Caracas" />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-3.5 py-2 text-[0.95rem] transition-colors hover:bg-white ${
                      active ? "bg-white ring-2 ring-ink" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={registration.registrationUrl} target="_blank" rel="noopener" className="btn btn-primary !min-h-10 !px-4 text-sm">
            Regístrate
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border-2 border-ink bg-white lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open ? (
        <nav id="menu-movil" aria-label="Principal móvil" className="border-t-2 border-ink bg-paper lg:hidden">
          <ul className="container-x grid gap-1 py-3">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex min-h-12 items-center rounded-2xl px-4 text-lg hover:bg-white aria-[current=page]:bg-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
