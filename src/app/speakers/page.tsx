import type { Metadata } from "next";
import Link from "next/link";
import { getContent, sessionsBySpeaker } from "@/lib/content";
import { PageHead } from "@/components/PageHead";
import { SpeakerAvatar } from "@/components/SpeakerAvatar";
import { Pending } from "@/components/Pending";

export const metadata: Metadata = {
  title: "Speakers",
  description: "Conoce a quienes dictan las charlas y workshops de DevFest Caracas 2026.",
  alternates: { canonical: "/speakers" },
};

export default async function SpeakersPage() {
  const c = await getContent();
  return (
    <>
      <PageHead title="Speakers" lead="Desarrolladores y desarrolladoras de la comunidad que comparten lo que construyen." />
      <ul className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {c.speakers.map((s, i) => (
          <li key={s.id} id={s.id} className="group scroll-mt-24 rounded-[28px] border-2 border-ink bg-white p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] border-2 border-ink">
              <SpeakerAvatar speaker={s} index={i} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
            </div>
            <div className="space-y-3 p-3">
              <h2 className="text-2xl font-medium">{s.name}</h2>
              <p className="text-muted">{[s.role, s.company].filter(Boolean).join(" · ") || <Pending>Cargo por confirmar</Pending>}</p>
              {s.bio ? <p>{s.bio}</p> : <Pending>Biografía por confirmar</Pending>}
              <ul className="grid gap-2 border-t-2 border-dashed border-ink/30 pt-3">
                {sessionsBySpeaker(c, s.id).map((ses) => (
                  <li key={ses.id}>
                    <Link href="/agenda" className="text-link underline underline-offset-2">
                      {ses.title}
                    </Link>
                    <span className="ml-2 font-mono text-xs text-muted">{ses.format === "workshop" ? "Workshop" : "Charla"}</span>
                  </li>
                ))}
              </ul>
              {s.links.length ? (
                <ul className="flex flex-wrap gap-3 text-sm">
                  {s.links.map((l) => (
                    <li key={l.url}>
                      <a href={l.url} target="_blank" rel="noopener" className="underline">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
