import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Registro, costo, horario, sede y qué llevar a DevFest Caracas 2026.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const { faq } = await getContent();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageHead title="FAQ" lead="Lo que más nos preguntan sobre DevFest Caracas 2026." />
      <div className="container-x grid max-w-3xl gap-3">
        {faq.map((f, i) => (
          <details key={f.id} open={i === 0} className="group rounded-3xl border-2 border-ink bg-white open:bg-card">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="px-6 pb-5 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
