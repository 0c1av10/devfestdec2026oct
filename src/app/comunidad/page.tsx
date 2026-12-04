import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { PageHead } from "@/components/PageHead";
import { GdgLogo } from "@/components/GdgLogo";
import { Pending } from "@/components/Pending";

export const metadata: Metadata = {
  title: "Comunidad",
  description: "GDG Caracas: la comunidad de desarrolladores de Google en Caracas, Venezuela.",
  alternates: { canonical: "/comunidad" },
};

export default async function ComunidadPage() {
  const { community } = await getContent();
  return (
    <>
      <PageHead title="Comunidad" lead={community.about} />
      <div className="container-x grid gap-6 lg:grid-cols-3">
        <section className="frame space-y-4 bg-white p-8 lg:col-span-2">
          <GdgLogo />
          <h2 className="text-2xl font-medium">Misión</h2>
          <p className="text-lg leading-relaxed">{community.mission}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Iniciativas">
            {community.initiatives.map((i) => (
              <li key={i} className="pill bg-mint">
                {i}
              </li>
            ))}
          </ul>
        </section>
        <section className="frame bg-butter p-8">
          <h2 className="mb-4 text-2xl font-medium">Enlaces oficiales</h2>
          <ul className="grid gap-2">
            {community.links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener" className="flex min-h-11 items-center justify-between rounded-full border-2 border-ink bg-white px-4 hover:bg-sky">
                  {l.label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="container-x mt-16">
        <h2 className="mb-6 text-4xl font-medium tracking-tight">Organizadores</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {community.organizers.map((o) => (
            <li key={o.name} className="rounded-3xl border-2 border-ink bg-white p-5">
              <p className="font-medium">{o.name}</p>
              <p className="text-sm text-muted">{[o.role, o.company].filter(Boolean).join(" · ")}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="container-x mt-16">
        <h2 className="mb-6 text-4xl font-medium tracking-tight">Patrocinadores</h2>
        {community.sponsors.length ? (
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {community.sponsors.map((s) => (
              <li key={s.name}>{s.name}</li>
            ))}
          </ul>
        ) : (
          <div className="rounded-3xl border-2 border-dashed border-ink p-8">
            <Pending>Patrocinadores por confirmar</Pending>
            <p className="mt-3 max-w-xl text-muted">¿Tu organización quiere apoyar DevFest Caracas 2026? Escríbenos por los canales oficiales de GDG Caracas.</p>
          </div>
        )}
        <p className="mt-10 max-w-3xl text-sm text-muted">{community.disclaimer}</p>
      </section>
    </>
  );
}
