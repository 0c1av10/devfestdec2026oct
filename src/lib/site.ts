import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const NAV = [
  { href: "/agenda", label: "Agenda" },
  { href: "/speakers", label: "Speakers" },
  { href: "/presentaciones", label: "Presentaciones" },
  { href: "/sede", label: "Sede" },
  { href: "/comunidad", label: "Comunidad" },
  { href: "/faq", label: "FAQ" },
  { href: "/asistente", label: "DevFest AI" },
] as const;

/** Per-page metadata; Next replaces `openGraph` wholesale, so the shared fields are repeated here. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const full = `${title} · DevFest Caracas 2026`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_VE",
      siteName: "DevFest Caracas 2026",
      url: path,
      title: full,
      description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "DevFest GDG Caracas 2026" }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.png"] },
  };
}
