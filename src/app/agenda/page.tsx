import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/site";
import { getContent } from "@/lib/content";
import { formatTime } from "@/lib/time";
import { AgendaExplorer } from "@/components/AgendaExplorer";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = pageMetadata("/agenda", "Agenda", "Charlas técnicas y workshops de DevFest Caracas 2026: IA, Gemini, Google Cloud, Flutter, MCP y más.");

export default async function AgendaPage() {
  const c = await getContent();
  return (
    <>
      <PageHead title="Agenda" lead={`${c.event.dateLabel} · ${c.event.timeLabel} · ${c.event.timezoneLabel}`} />
      <div className="container-x grid gap-12 lg:grid-cols-[17rem_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="mb-3 font-medium">Bloques del día</h2>
          <ol className="grid gap-2 font-mono text-sm">
            {c.agenda.blocks.map((b) => (
              <li key={b.start} className="rounded-2xl border-2 border-ink bg-white px-4 py-3">
                <span className="block">
                  {formatTime(b.start)} – {formatTime(b.end)}
                </span>
                <span className="font-sans text-muted">{b.label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-2xl bg-butter p-4 text-sm">{c.agenda.note}</p>
        </aside>
        <AgendaExplorer agenda={c.agenda} speakers={c.speakers} event={c.event} venue={c.venue} presentations={c.presentations.items} />
      </div>
      <section aria-labelledby="agenda-oficial" className="container-x mt-16">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h2 id="agenda-oficial" className="text-2xl font-medium">Agenda oficial</h2>
          <a href="/agenda/agenda-devfest-caracas-2026.png" download className="btn btn-ghost !min-h-11 text-sm">
            Descargar imagen (PNG)
          </a>
        </div>
        <Image
          src="/agenda/agenda-devfest-caracas-2026.webp"
          alt={`Agenda de ${c.event.name}, ${c.event.dateLabel}, de 9:00 a. m. a 3:45 p. m.: bienvenida, 7 charlas y workshops, y cierre.`}
          width={2100}
          height={1190}
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="h-auto w-full rounded-3xl border-2 border-ink"
        />
      </section>
    </>
  );
}
