"use client";

import { useState } from "react";

export function MapEmbed({ query, title, auto = false, className }: { query: string; title: string; auto?: boolean; className?: string }) {
  const [load, setLoad] = useState(auto);
  const q = encodeURIComponent(query);
  return (
    <div className={className ?? "frame relative aspect-[4/3] bg-sky sm:aspect-[16/10]"}>
      {load ? (
        <iframe
          title={`Mapa: ${title}`}
          src={`https://www.google.com/maps?q=${q}&output=embed&hl=es`}
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <p className="max-w-xs">El mapa de Google Maps se carga solo cuando lo pides, para ahorrar datos.</p>
          <button type="button" className="btn btn-primary" onClick={() => setLoad(true)}>
            Ver mapa
          </button>
        </div>
      )}
    </div>
  );
}
