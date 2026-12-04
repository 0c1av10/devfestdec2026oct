# Arquitectura

```
src/
  app/                 Rutas (App Router), metadata, sitemap, robots, manifest
    api/assistant/     POST /api/assistant (DevFest AI)
  components/          UI (Header, Footer, Wordmark, AgendaExplorer, Assistant, ...)
  content/             Fuente de verdad v1 (JSON)
  lib/
    content.ts         ContentSource: acceso único al contenido
    types.ts           Tipos del contenido
    calendar.ts        Enlaces de Google Calendar
    time.ts            Horas en America/Caracas (GMT-4)
    knowledge.ts       Base de conocimiento + prompt + modo demo
    rate-limit.ts      Límite de uso del asistente
  fonts/               Google Sans Flex (subset latin)
public/                Assets optimizados (brand, speakers, venue, og.png)
scripts/               validate-content.mjs
```

## Renderizado

Todas las páginas de contenido son estáticas (SSG). Solo `/asistente` (para saber si hay clave de Gemini) y `/api/assistant` se ejecutan en servidor. Los componentes cliente se limitan a: menú móvil, cuenta regresiva, filtros de agenda, mapa bajo demanda y chat.

## Contenido

`src/lib/content.ts` expone `getContent()` detrás de la interfaz `ContentSource`. Hoy la implementación lee los JSON de `src/content`. Para migrar a Firestore:

1. Crear colecciones `event`, `sessions`, `speakers`, `venue`, `community`, `faq` con la forma de `src/lib/types.ts`.
2. Implementar `firestoreSource: ContentSource` con `firebase-admin` (solo servidor).
3. Asignar `contentSource = firestoreSource` y usar `revalidate` (ISR) en las páginas.

Las páginas y el asistente no cambian.

Convención de datos pendientes: `null` (o lista vacía) = no confirmado. La UI muestra el componente `Pending` ("Por confirmar"); nunca se inventan horas, bios, enlaces ni patrocinadores.

## DevFest AI

Flujo de `POST /api/assistant`:

1. Límite por IP: `ASSISTANT_RATE_PER_MINUTE` (6) y `ASSISTANT_RATE_PER_DAY` (60). En memoria por instancia; para varias instancias, mover a Firestore o Redis.
2. Saneamiento: máx. 8 turnos y 500 caracteres por mensaje.
3. `buildKnowledge()` arma un texto plano solo con los JSON validados, incluyendo explícitamente lo que está "por confirmar".
4. Con `GEMINI_API_KEY`: `gemini-2.5-flash`, `temperature 0.2`, `maxOutputTokens 600`, instrucción de sistema que prohíbe conocimiento externo e inventar datos.
5. Sin clave: modo demostración, búsqueda por palabras clave sobre la misma base. La UI muestra un aviso visible.

La clave nunca llega al cliente.

### Google ADK

Evaluado y no adoptado en v1: el asistente hace una sola llamada con contexto completo (la base cabe holgadamente en el contexto de Gemini), sin herramientas ni pasos múltiples. ADK tiene sentido cuando haya herramientas reales (consultar cupos en Firestore, inscribir en sesiones, sincronizar con Google Calendar del usuario). En ese caso, exponer `getContent()` como herramientas de un agente ADK detrás de la misma ruta.

## Accesibilidad y rendimiento

- HTML semántico, `lang="es-VE"`, enlace "Saltar al contenido", foco visible, `aria-current`, `aria-pressed` en filtros, `aria-live` en resultados y chat.
- `prefers-reduced-motion` desactiva animaciones.
- Imágenes WebP/AVIF con `next/image`; mapa de Google cargado solo bajo demanda; fuentes con `display: swap`.
- Google Analytics solo si existe `NEXT_PUBLIC_GA_ID`.
