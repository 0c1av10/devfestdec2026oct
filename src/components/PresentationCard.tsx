import Image from "next/image";
import type { PendingPresentation, Presentation } from "@/lib/types";

function Arrow() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PresentationCard({ p }: { p: Presentation }) {
  return (
    <li className="group flex flex-col rounded-[28px] border-2 border-ink bg-white p-3">
      <a
        href={p.url}
        target="_blank"
        rel="noopener"
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-video overflow-hidden rounded-[20px] border-2 border-ink bg-card"
      >
        <Image
          src={p.cover}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute right-2.5 top-2.5 rounded-full border-2 border-ink bg-white px-2.5 py-0.5 font-mono text-[0.7rem] uppercase tracking-wide">
          {p.format}
        </span>
      </a>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="text-2xl font-medium">{p.name}</h3>
        <p className="text-muted">{p.role}</p>
        <p className="mt-1 font-medium leading-snug">{p.talk}</p>
        <div className="mt-auto flex flex-col items-start gap-1.5 pt-2">
          <a
            href={p.url}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted underline decoration-dotted underline-offset-4 transition-colors hover:text-ink"
          >
            Ver presentación <Arrow />
          </a>
          {p.videoUrl ? (
            <a
              href={p.videoUrl}
              target="_blank"
              rel="noopener"
              aria-label={`Ver la charla de ${p.name} en el video, desde el minuto ${p.videoTime}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted underline decoration-dotted underline-offset-4 transition-colors hover:text-ink"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              Ver su charla · {p.videoTime}
            </a>
          ) : (
            <span aria-hidden="true" className="h-4" />
          )}
        </div>
      </div>
    </li>
  );
}

export function PendingPresentationCard({ p }: { p: PendingPresentation }) {
  return (
    <li className="flex flex-col rounded-[28px] border-2 border-dashed border-ink/60 p-3">
      <div className="flex aspect-video items-center justify-center rounded-[20px] border-2 border-dashed border-ink/40 font-mono text-xs uppercase tracking-wide text-muted">
        próximamente
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="text-2xl font-medium">{p.name}</h3>
        <p className="text-muted">{p.role}</p>
        <p className="mt-1 font-medium leading-snug">{p.talk}</p>
      </div>
    </li>
  );
}
