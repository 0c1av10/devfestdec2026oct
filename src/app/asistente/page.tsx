import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Assistant } from "@/components/Assistant";

export const metadata: Metadata = {
  title: "DevFest AI",
  description: "Pregunta por la agenda, los speakers y la sede, o arma tu itinerario de DevFest Caracas 2026.",
  alternates: { canonical: "/asistente" },
};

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
