import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { formatTime } from "@/lib/time";
import { AgendaExplorer } from "@/components/AgendaExplorer";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Agenda",
  description: "Charlas técnicas y workshops de DevFest Caracas 2026: IA, Gemini, Google Cloud, Flutter, MCP y más.",
  alternates: { canonical: "/agenda" },
};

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
        <AgendaExplorer agenda={c.agenda} speakers={c.speakers} event={c.event} venue={c.venue} />
      </div>
    </>
  );
}
