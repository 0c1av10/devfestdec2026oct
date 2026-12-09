import { getContent } from "@/lib/content";
import { buildKnowledge } from "@/lib/knowledge";

export const dynamic = "force-static";

export async function GET() {
  const body = `# DevFest Caracas 2026: contenido completo\n\nDatos validados publicados en el sitio. Lo marcado "por confirmar" aún no está confirmado.\n\n${buildKnowledge(await getContent())}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
