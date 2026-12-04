import type { Metadata } from "next";
import Image from "next/image";
import { getContent } from "@/lib/content";
import { PageHead } from "@/components/PageHead";
import { MapEmbed } from "@/components/MapEmbed";
import { Pending } from "@/components/Pending";

export const metadata: Metadata = {
  title: "Sede",
  description: "Auditorio Dr. Manuel Bemporad, Escuela de Computación, Facultad de Ciencias, UCV, Caracas.",
  alternates: { canonical: "/sede" },
};

export default async function SedePage() {
  const { venue } = await getContent();
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venue.mapsQuery)}`;
  return (
    <>
      <PageHead title="Sede" lead={`${venue.name} · ${venue.building} · ${venue.institution}`} />
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <address className="not-italic">
            <p className="text-2xl font-medium">{venue.name}</p>
            <p className="mt-1 text-lg">{venue.building}</p>
            <p className="text-lg">{venue.institution}</p>
            <p className="mt-2 text-muted">{venue.address}</p>
          </address>
          <div className="flex flex-wrap gap-3">
            <a href={directions} target="_blank" rel="noopener" className="btn btn-primary">
              Cómo llegar con Google Maps
            </a>
          </div>
          <ul className="grid gap-2">
            {venue.notes.map((n) => (
              <li key={n} className="rounded-2xl border-2 border-ink bg-white px-4 py-3">
                {n}
              </li>
            ))}
          </ul>
          <div>
            <h2 className="mb-2 font-medium">Acceso a la Facultad</h2>
            {venue.access ? <p>{venue.access}</p> : <Pending>Indicaciones de acceso y estacionamiento por confirmar</Pending>}
          </div>
        </div>
        <MapEmbed query={venue.mapsQuery} title={venue.name} />
      </div>
      <ul className="container-x mt-12 grid gap-4 md:grid-cols-3">
        {venue.photos.map((p) => (
          <li key={p.src} className="frame relative aspect-square">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
          </li>
        ))}
      </ul>
    </>
  );
}
