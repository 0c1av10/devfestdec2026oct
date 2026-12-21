"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Agenda, EventInfo, Presentation, Speaker, Venue } from "@/lib/types";
import { eventCalendarUrl, sessionCalendarUrl } from "@/lib/calendar";
import { addMinutes, formatDuration, formatTime } from "@/lib/time";
import { Pending } from "./Pending";

const FORMAT_LABEL = { charla: "Charla técnica", workshop: "Workshop" } as const;
const FORMAT_TINT = { charla: "bg-cyan", workshop: "bg-mint" } as const;
const AVATAR_TINTS = ["bg-mint", "bg-cyan", "bg-blush", "bg-butter"];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

interface Props {
  agenda: Agenda;
  speakers: Speaker[];
  event: EventInfo;
  venue: Venue;
  presentations?: Presentation[];
  limit?: number;
}

export function AgendaExplorer({ agenda, speakers, event, venue, presentations, limit }: Props) {
  const topics = useMemo(() => Array.from(new Set(agenda.sessions.flatMap((s) => s.topics))).sort(), [agenda.sessions]);
  const [topic, setTopic] = useState<string | null>(null);
  const [format, setFormat] = useState<"charla" | "workshop" | null>(null);

  const sessions = agenda.sessions
    .filter((s) => (!topic || s.topics.includes(topic)) && (!format || s.format === format))
    .sort((a, b) => a.order - b.order)
    .slice(0, limit);

  const wholeEvent = eventCalendarUrl(event, venue);
  const chip = (active: boolean) =>
    `min-h-10 rounded-full border-2 border-ink px-4 text-sm transition-colors ${active ? "bg-ink text-white" : "bg-white hover:bg-sky"}`;

  return (
    <div>
      {!limit ? (
        <div className="mb-8 space-y-3">
          <fieldset className="flex min-w-0 flex-wrap gap-2">
            <legend className="sr-only">Filtrar por temática</legend>
            <button type="button" className={chip(topic === null)} aria-pressed={topic === null} onClick={() => setTopic(null)}>
              Todas las temáticas
            </button>
            {topics.map((t) => (
              <button key={t} type="button" className={chip(topic === t)} aria-pressed={topic === t} onClick={() => setTopic(topic === t ? null : t)}>
                {t}
              </button>
            ))}
          </fieldset>
          <fieldset className="flex min-w-0 flex-wrap gap-2">
            <legend className="sr-only">Filtrar por formato</legend>
            <button type="button" className={chip(format === null)} aria-pressed={format === null} onClick={() => setFormat(null)}>
              Charlas y workshops
            </button>
            {(["charla", "workshop"] as const).map((f) => (
              <button key={f} type="button" className={chip(format === f)} aria-pressed={format === f} onClick={() => setFormat(format === f ? null : f)}>
                {FORMAT_LABEL[f]}
              </button>
            ))}
          </fieldset>
          <p className="text-sm text-muted" aria-live="polite">
            {sessions.length} {sessions.length === 1 ? "sesión" : "sesiones"} · {event.timezoneLabel}
          </p>
        </div>
      ) : null}

      <ol className="grid gap-4">
        {sessions.map((s) => {
          const people = s.speakerIds.map((id) => speakers.find((sp) => sp.id === id)).filter((x): x is Speaker => Boolean(x));
          const cal = sessionCalendarUrl(s, people, event, venue);
          const deck = presentations?.find((p) => p.sessionId === s.id);
          return (
            <li key={s.id} className="reveal grid gap-4 rounded-[24px] border-2 border-ink bg-white p-5 sm:grid-cols-[9rem_1fr_auto] sm:items-center sm:p-6">
              <div className="flex items-center gap-3 sm:block">
                {s.start ? (
                  <p className="font-mono text-lg">
                    {formatTime(s.start)}
                    {s.durationMinutes ? <span className="block text-sm text-muted">a {formatTime(addMinutes(s.start, s.durationMinutes))}</span> : null}
                  </p>
                ) : (
                  <Pending>Hora por confirmar</Pending>
                )}
              </div>
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border-2 border-ink px-3 py-0.5 text-xs font-medium ${FORMAT_TINT[s.format]}`}>{FORMAT_LABEL[s.format]}</span>
                  {s.durationMinutes ? <span className="font-mono text-xs text-muted">{formatDuration(s.durationMinutes)}</span> : <Pending>Duración por confirmar</Pending>}
                  {s.credits ? <span className="rounded-full border-2 border-ink bg-butter px-3 py-0.5 text-xs font-medium">Incluye créditos</span> : null}
                </div>
                <h3 className="text-xl leading-snug font-medium text-balance sm:text-2xl">{s.title}</h3>
                <ul className="mt-3 grid gap-2">
                  {people.map((p) => {
                    const role = [p.role, p.company].filter(Boolean).join(" · ");
                    return (
                      <li key={p.id} className="flex items-center gap-3">
                        <span className="relative size-11 shrink-0 overflow-hidden rounded-full border-2 border-ink">
                          {p.photo ? (
                            <Image src={p.photo} alt={`Foto de ${p.name}`} fill sizes="44px" className="object-cover" />
                          ) : (
                            <span aria-hidden="true" className={`flex h-full w-full items-center justify-center text-sm font-bold ${AVATAR_TINTS[speakers.indexOf(p) % AVATAR_TINTS.length]}`}>
                              {initials(p.name)}
                            </span>
                          )}
                        </span>
                        <span className="min-w-0 leading-tight">
                          <Link href={`/speakers#${p.id}`} className="font-medium text-link underline-offset-2 hover:underline">
                            {p.name}
                          </Link>
                          {role ? <span className="block text-sm text-muted">{role}</span> : null}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-2 font-mono text-xs text-muted">{s.topics.join(" · ")}</p>
                {deck ? (
                  <a
                    href={deck.url}
                    target="_blank"
                    rel="noopener"
                    className="mt-3 inline-flex items-center gap-1 text-sm text-link underline underline-offset-2"
                  >
                    Ver presentación
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
              <a
                href={cal ?? wholeEvent}
                target="_blank"
                rel="noopener"
                className="btn btn-ghost !min-h-11 text-sm"
                aria-label={cal ? `Añadir “${s.title}” a Google Calendar` : "Añadir DevFest Caracas 2026 (día completo) a Google Calendar"}
              >
                {cal ? "Añadir a Google Calendar" : "Añadir el evento a Calendar"}
              </a>
            </li>
          );
        })}
      </ol>
      {sessions.length === 0 ? <p className="rounded-2xl border-2 border-dashed border-ink p-6">No hay sesiones con esos filtros.</p> : null}
    </div>
  );
}
