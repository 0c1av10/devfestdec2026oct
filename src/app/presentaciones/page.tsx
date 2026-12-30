import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { getContent } from "@/lib/content";
import { PageHead } from "@/components/PageHead";
import { PendingPresentationCard, PresentationCard } from "@/components/PresentationCard";
import { VideoEmbed } from "@/components/VideoEmbed";

export const metadata: Metadata = pageMetadata(
  "/presentaciones",
  "Presentaciones",
  "Videos y diapositivas de las charlas y workshops de DevFest Caracas 2026.",
);

export default async function PresentacionesPage() {
  const c = await getContent();
  const { presentations } = c;
  const video = presentations.video;
  return (
    <>
      <PageHead title="Presentaciones" lead={presentations.intro} titleClassName="text-4xl sm:text-6xl lg:text-7xl" />
      <div className="container-x">
        {video ? (
          <section aria-labelledby="video-conferencia" className="mb-16">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
              <h2 id="video-conferencia" className="scroll-mt-20 text-3xl font-medium tracking-tight sm:text-4xl">
                El video de la conferencia
              </h2>
              <span className="pill font-mono text-xs uppercase tracking-wide">{video.channel}</span>
            </div>
            <VideoEmbed id={video.id} title={video.title} poster={video.poster} />
          </section>
        ) : null}
        <p className="mb-8">
          <span className="pill font-mono text-sm">
            {presentations.items.length} disponibles
          </span>
        </p>
        <ul id="ponencias" className="scroll-mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {presentations.items.map((p) => (
            <PresentationCard key={p.id} p={p} />
          ))}
          {presentations.pending.map((p) => (
            <PendingPresentationCard key={p.name} p={p} />
          ))}
        </ul>
        <p className="mt-8 font-mono text-xs text-muted">
          Los videos y las diapositivas se abren en una pestaña nueva.
        </p>
      </div>
    </>
  );
}
