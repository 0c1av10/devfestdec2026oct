import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { getContent } from "@/lib/content";
import { PageHead } from "@/components/PageHead";
import { PendingPresentationCard, PresentationCard } from "@/components/PresentationCard";

export const metadata: Metadata = pageMetadata(
  "/presentaciones",
  "Presentaciones",
  "Las diapositivas de las charlas y workshops de DevFest Caracas 2026, para leerlas cuando quieras.",
);

export default async function PresentacionesPage() {
  const c = await getContent();
  const { presentations } = c;
  return (
    <>
      <PageHead title="Presentaciones" lead={presentations.intro} titleClassName="text-4xl sm:text-6xl lg:text-7xl" />
      <div className="container-x">
        <p className="mb-8">
          <span className="pill font-mono text-sm">
            {presentations.items.length} disponibles · {presentations.pending.length} por subir
          </span>
        </p>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {presentations.items.map((p) => (
            <PresentationCard key={p.id} p={p} />
          ))}
          {presentations.pending.map((p) => (
            <PendingPresentationCard key={p.name} p={p} />
          ))}
        </ul>
        <p className="mt-8 font-mono text-xs text-muted">
          Cada presentación se abre en una pestaña nueva, en modo lectura.
        </p>
      </div>
    </>
  );
}
