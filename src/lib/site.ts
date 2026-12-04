export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const NAV = [
  { href: "/agenda", label: "Agenda" },
  { href: "/speakers", label: "Speakers" },
  { href: "/sede", label: "Sede" },
  { href: "/comunidad", label: "Comunidad" },
  { href: "/faq", label: "FAQ" },
  { href: "/asistente", label: "DevFest AI" },
] as const;
