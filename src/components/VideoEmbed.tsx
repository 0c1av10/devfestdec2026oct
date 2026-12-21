"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Reproductor de YouTube con carga diferida: hasta que no se pulsa "Reproducir"
 * no se descarga nada de YouTube, igual que el mapa de la sede.
 */
export function VideoEmbed({
  id,
  title,
  poster,
  className,
}: {
  id: string;
  title: string;
  poster: string;
  className?: string;
}) {
  const [load, setLoad] = useState(false);
  return (
    <div className={className ?? "frame relative aspect-video bg-ink"}>
      {load ? (
        <iframe
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoad(true)}
          aria-label={`Reproducir el video: ${title}`}
          className="group absolute inset-0 flex h-full w-full items-center justify-center"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1200px) 1136px, 100vw"
            className="object-cover"
            priority={false}
          />
          <span aria-hidden="true" className="absolute inset-0 bg-ink/25 transition-colors duration-300 group-hover:bg-ink/10" />
          <span className="relative flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-2.5 text-sm font-medium transition-transform duration-200 group-hover:-translate-y-0.5 sm:gap-2.5 sm:px-6 sm:py-3 sm:text-base">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            Reproducir
          </span>
        </button>
      )}
    </div>
  );
}
