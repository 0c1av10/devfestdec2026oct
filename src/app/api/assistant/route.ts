import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { getContent } from "@/lib/content";
import { buildKnowledge, demoAnswer, SYSTEM_PROMPT } from "@/lib/knowledge";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_CHARS = 500;
const MAX_TURNS = 8;

interface Msg {
  role: "user" | "model";
  text: string;
}

const MAX_BODY_BYTES = 16_000;
const PROXY_HOPS = Math.max(1, Number(process.env.ASSISTANT_TRUSTED_PROXY_HOPS ?? 1));

/** Client IP as appended by the trusted proxy chain; left-most X-Forwarded-For entries are client-controlled. */
function clientKey(req: Request) {
  const chain = (req.headers.get("x-forwarded-for") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return chain.at(-PROXY_HOPS) ?? chain[0] ?? req.headers.get("x-real-ip") ?? "anon";
}

async function readCapped(req: Request, max: number): Promise<string | null> {
  if (Number(req.headers.get("content-length") ?? 0) > max) return null;
  const reader = req.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

export function GET() {
  return NextResponse.json({ mode: process.env.GEMINI_API_KEY ? "gemini" : "demo" });
}

export async function POST(req: Request) {
  const key = clientKey(req);
  const minute = rateLimit(`m:${key}`, Number(process.env.ASSISTANT_RATE_PER_MINUTE ?? 6), 60_000);
  const day = rateLimit(`d:${key}`, Number(process.env.ASSISTANT_RATE_PER_DAY ?? 60), 86_400_000);
  if (!minute.ok || !day.ok) {
    return NextResponse.json(
      { error: "Has hecho muchas preguntas seguidas. Intenta de nuevo en un momento." },
      { status: 429, headers: { "Retry-After": String(Math.max(minute.retryAfter, day.ok ? 0 : day.retryAfter)) } },
    );
  }

  const raw = await readCapped(req, MAX_BODY_BYTES);
  if (raw === null) {
    return NextResponse.json({ error: "La solicitud es demasiado grande." }, { status: 413 });
  }

  let messages: Msg[];
  try {
    const body = JSON.parse(raw);
    messages = (Array.isArray(body?.messages) ? body.messages : [])
      .filter((m: Msg) => (m?.role === "user" || m?.role === "model") && typeof m.text === "string")
      .slice(-MAX_TURNS)
      .map((m: Msg) => ({ role: m.role, text: m.text.slice(0, MAX_CHARS) }));
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }
  const last = messages.at(-1);
  if (!last || last.role !== "user" || !last.text.trim()) {
    return NextResponse.json({ error: "Escribe una pregunta." }, { status: 400 });
  }

  const content = await getContent();
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ mode: "demo", text: demoAnswer(last.text, content) });
  }
  const knowledge = buildKnowledge(content);

  try {
    const ai = new GoogleGenAI({ apiKey });
    const res = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL ?? "gemini-2.5-flash",
      contents: messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
      config: {
        systemInstruction: `${SYSTEM_PROMPT}\n\nBASE DE CONOCIMIENTO:\n${knowledge}`,
        temperature: 0.2,
        maxOutputTokens: 600,
      },
    });
    const text = res.text?.trim();
    return NextResponse.json({ mode: "gemini", text: text || "No tengo esa información en los datos del evento." });
  } catch (err) {
    console.error("assistant_error", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "El asistente no está disponible en este momento." }, { status: 502 });
  }
}
