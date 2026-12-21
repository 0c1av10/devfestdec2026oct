import type { SiteContent } from "./types";
import { NAV, SITE_URL } from "./site";
import { formatDuration, formatTime } from "./time";

/** llms.txt (https://llmstxt.org) built from the same validated JSON as the site. */
export function buildLlmsTxt(c: SiteContent) {
  const { event, venue, agenda } = c;
  const name = (id: string) => c.speakers.find((s) => s.id === id)?.name ?? id;
  const pages: Record<string, string> = {
    "/agenda": "Agenda con horarios de charlas técnicas y workshops",
    "/speakers": "Speakers, cargos y sesiones",
    "/presentaciones": "Diapositivas de las charlas y workshops, para leerlas",
    "/sede": "Sede, dirección y cómo llegar",
    "/comunidad": "GDG Caracas, organizadores y enlaces oficiales",
    "/faq": "Preguntas frecuentes: registro, costo, horario, laptop",
    "/asistente": "DevFest AI, asistente que responde solo con datos del evento",
  };
  return [
    `# ${event.name}`,
    "",
    `> ${event.tagline} ${event.dateLabel}, ${event.timeLabel}, ${event.timezoneLabel}. ${event.modality}, ${event.price.toLowerCase()}. Organiza ${event.organizer}. Sede: ${venue.name}, ${venue.building}, ${venue.institution}.`,
    "",
    event.description,
    "",
    `- Registro oficial: ${event.registrationUrl}`,
    `- Temas: ${event.themes.join(", ")}`,
    `- Estado de la agenda: ${agenda.status}. ${agenda.note}`,
    "",
    "## Páginas",
    "",
    `- [Inicio](${SITE_URL}/): fecha, sede, cuenta regresiva y registro`,
    ...NAV.map((n) => `- [${n.label}](${SITE_URL}${n.href}): ${pages[n.href] ?? n.label}`),
    "",
    "## Sesiones",
    "",
    ...agenda.sessions.map(
      (s) =>
        `- [${s.title}](${SITE_URL}/agenda): ${s.speakerIds.map(name).join(", ")} (${s.format}; ${s.topics.join(", ")}; hora: ${
          s.start ? formatTime(s.start) : "por confirmar"
        }; duración: ${s.durationMinutes ? formatDuration(s.durationMinutes) : "por confirmar"}${s.credits ? "; incluye créditos" : ""})`,
    ),
    "",
    "## Optional",
    "",
    `- [Contenido completo en texto](${SITE_URL}/llms-full.txt): agenda, speakers, sede, comunidad y FAQ`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    ...c.community.links.map((l) => `- [${l.label}](${l.url})`),
    "",
  ].join("\n");
}
