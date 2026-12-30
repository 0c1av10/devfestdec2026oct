import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import Image from "next/image";
import { getContent, sessionsBySpeaker } from "@/lib/content";
import { PageHead } from "@/components/PageHead";
import { SpeakerAvatar } from "@/components/SpeakerAvatar";
import { Pending } from "@/components/Pending";
import { Bio } from "@/components/Bio";

export const metadata: Metadata = pageMetadata(
  "/speakers",
  "Speakers",
  "Conoce a quienes dictan las charlas y workshops de DevFest Caracas 2026.",
);

export default async function SpeakersPage() {
  const c = await getContent();
  return (
    <>
      <PageHead
        title="Speakers"
        lead="Desarrolladores y desarrolladoras de la comunidad que comparten lo que construyen."
      />
      <ul className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {c.speakers.map((s, i) => (
          <li
            key={s.id}
            id={s.id}
            className="group scroll-mt-24 rounded-[28px] border-2 border-ink bg-white p-3"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] border-2 border-ink">
              <SpeakerAvatar
                speaker={s}
                index={i}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
              />
            </div>
            <div className="space-y-3 p-3">
              <h2 className="text-2xl font-medium">{s.name}</h2>
              <p className="text-muted">
                {[s.role, s.company].filter(Boolean).join(" · ") || (
                  <Pending>Cargo por confirmar</Pending>
                )}
              </p>
              {s.bio ? (
                <Bio text={s.bio} />
              ) : (
                <Pending>Biografía por confirmar</Pending>
              )}
              <ul className="grid gap-2 border-t-2 border-dashed border-ink/30 pt-3">
                {sessionsBySpeaker(c, s.id).map((ses) => {
                  const deck = c.presentations.items.find((p) => p.sessionId === ses.id);
                  return (
                    <li key={ses.id}>
                      <Link
                        href="/agenda"
                        className="text-link underline underline-offset-2"
                      >
                        {ses.title}
                      </Link>
                      <span className="ml-2 font-mono text-xs text-muted">
                        {ses.format === "workshop" ? "Workshop" : "Charla"}
                      </span>
                      {deck ? (
                        <a
                          href={deck.url ?? deck.videoUrl}
                          target="_blank"
                          rel="noopener"
                          className="ml-2 text-sm text-link underline underline-offset-2"
                        >
                          {deck.url ? "Ver presentación" : "Ver charla"}
                        </a>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
              {s.links.length ? (
                <ul className="flex flex-wrap gap-3 text-sm">
                  {s.links.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener"
                        className="underline"
                      >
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
      <section aria-labelledby="facilitadores" className="container-x mt-20">
        <h2
          id="facilitadores"
          className="mb-6 text-4xl font-medium tracking-tight"
        >
          Facilitadores
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.community.facilitators.map((f) => (
            <li
              key={f.name}
              className="space-y-4 rounded-[28px] border-2 border-ink bg-white p-4"
            >
              <div className="flex items-center gap-4">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-full border-2 border-ink bg-butter">
                  {f.photo ? (
                    <Image
                      src={f.photo}
                      alt={`Foto de ${f.name}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div>
                  <p className="font-medium leading-snug">{f.name}</p>
                  <p className="text-sm text-muted">
                    {[f.role, f.company].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </div>
              {f.bio ? (
                <Bio text={f.bio} className="text-sm" />
              ) : (
                <Pending>Biografía por confirmar</Pending>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
