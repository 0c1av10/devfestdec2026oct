"use client";

import { useEffect, useRef, useState } from "react";

interface Msg {
  role: "user" | "model";
  text: string;
}

const SUGGESTIONS = [
  "¿Qué workshops hay?",
  "Me interesan los agentes de IA, ¿qué me recomiendas?",
  "Arma mi itinerario si me gusta Mobile y Backend",
  "¿Dónde es la sede y a qué hora empieza?",
];

export function Assistant() {
  const [mode, setMode] = useState<"demo" | "gemini" | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    fetch("/api/assistant")
      .then((r) => r.json())
      .then((d) => setMode(d.mode))
      .catch(() => setMode("demo"));
  }, []);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next = [...messages, { role: "user" as const, text: q }];
    setMessages(next);
    setInput("");
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-8) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "No se pudo responder.");
      if (data.mode) setMode(data.mode);
      setMessages([...next, { role: "model", text: data.text }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo responder.");
    } finally {
      setBusy(false);
      requestAnimationFrame(() => listRef.current?.lastElementChild?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  }

  return (
    <section aria-label="Conversación con DevFest AI" className="frame bg-white">
      {mode === null ? (
        <p className="border-b-2 border-ink px-5 py-3 text-sm text-muted">Conectando…</p>
      ) : mode === "demo" ? (
        <p role="note" className="border-b-2 border-ink bg-butter px-5 py-3 text-sm">
          <strong>Modo demostración.</strong> Gemini aún no está conectado: las respuestas salen de una búsqueda local en los datos publicados del evento, sin IA generativa.
        </p>
      ) : (
        <p className="border-b-2 border-ink bg-sky px-5 py-3 text-sm">Responde con Gemini usando solo la información publicada del evento.</p>
      )}
      <ol ref={listRef} className="grid max-h-[60vh] min-h-64 gap-3 overflow-y-auto p-5" aria-live="polite">
        {messages.length === 0 ? (
          <li className="text-muted">Pregunta por la agenda, los speakers, la sede o pide un itinerario según tus intereses.</li>
        ) : null}
        {messages.map((m, i) => (
          <li
            key={i}
            className={`max-w-[85%] whitespace-pre-wrap [overflow-wrap:anywhere] rounded-3xl border-2 border-ink px-4 py-3 ${
              m.role === "user" ? "justify-self-end bg-ink text-white" : "justify-self-start bg-paper"
            }`}
          >
            <span className="sr-only">{m.role === "user" ? "Tú: " : "DevFest AI: "}</span>
            {m.text}
          </li>
        ))}
        {busy ? <li className="justify-self-start font-mono text-sm text-muted">Pensando…</li> : null}
      </ol>
      {error ? (
        <p role="alert" className="mx-5 mb-3 rounded-2xl bg-blush px-4 py-2 text-sm">
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2 px-5 pb-3">
        {SUGGESTIONS.map((s) => (
          <button key={s} type="button" disabled={busy} onClick={() => send(s)} className="rounded-full border-2 border-ink bg-paper px-3 py-1.5 text-sm hover:bg-sky disabled:opacity-50">
            {s}
          </button>
        ))}
      </div>
      <form
        className="flex gap-2 border-t-2 border-ink p-3"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor="pregunta" className="sr-only">
          Escribe tu pregunta
        </label>
        <input
          id="pregunta"
          value={input}
          maxLength={500}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu pregunta…"
          className="min-h-12 min-w-0 flex-1 rounded-full border-2 border-ink bg-paper px-4 placeholder:text-muted"
          autoComplete="off"
        />
        <button type="submit" className="btn btn-primary shrink-0 !px-5" disabled={busy || !input.trim()}>
          Enviar
        </button>
      </form>
    </section>
  );
}
