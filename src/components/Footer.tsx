import Link from "next/link";
import { NAV } from "@/lib/site";
import { GdgLogo } from "./GdgLogo";
import community from "@/content/community.json";
import event from "@/content/event.json";

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-white">
      <div className="container-x grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <GdgLogo inline chapter="Caracas" />
          <p className="max-w-sm text-sm text-muted">{community.disclaimer}</p>
        </div>
        <div className="space-y-3">
          <h2 className="font-medium">{event.name}</h2>
          <p className="text-sm">
            {event.dateLabel}
            <br />
            {event.timeLabel} · {event.price}
          </p>
          <a href={event.registrationUrl} target="_blank" rel="noopener" className="btn btn-primary !min-h-11 text-sm">
            Regístrate gratis
          </a>
        </div>
        <nav aria-label="Secciones">
          <h2 className="mb-3 font-medium">Secciones</h2>
          <ul className="grid gap-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-medium">Comunidad</h2>
          <ul className="grid gap-2">
            {community.links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener" className="hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="container-x pb-8 font-mono text-xs text-muted">DevFest Caracas 2026 · GDG Caracas · Universidad Central de Venezuela</p>
    </footer>
  );
}
