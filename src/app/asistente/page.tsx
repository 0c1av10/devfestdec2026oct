import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { PageHead } from "@/components/PageHead";
import { Assistant } from "@/components/Assistant";

export const metadata: Metadata = pageMetadata("/asistente", "DevFest AI", "Pregunta por la agenda, los speakers y la sede, o arma tu itinerario de DevFest Caracas 2026.");

export default function AsistentePage() {
  return (
    <>
      <PageHead title="DevFest AI" lead="Consulta la agenda, pide recomendaciones según tus intereses o arma tu itinerario. Solo responde con información publicada del evento." />
      <div className="container-x max-w-3xl">
        <Assistant />
      </div>
    </>
  );
}
