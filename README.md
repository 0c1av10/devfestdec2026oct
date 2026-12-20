# DevFest Caracas 2026 · GDG Caracas

Sitio oficial de DevFest Caracas 2026 (viernes 11 de diciembre de 2026, Auditorio Dr. Manuel Bemporad, Escuela de Computación, UCV).

Repositorio temporal de desarrollo. Destino final: `gdg-caracas/devfestdec2026` (ver [docs/MIGRACION.md](docs/MIGRACION.md)).

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Google Sans Flex / Google Sans Code (Google Fonts)
- Gemini API (`@google/genai`) para DevFest AI, solo en servidor
- Firebase App Hosting (configuración lista, sin desplegar)

## Secciones

| Ruta | Contenido |
| --- | --- |
| `/` | Hero, fecha y sede, cuenta regresiva, registro, intro, agenda destacada, speakers, sede |
| `/agenda` | Agenda con filtros por temática y formato, botones de Google Calendar (hora de Venezuela) |
| `/speakers` | Speakers, cargo, sesión asociada |
| `/sede` | Dirección, Google Maps (carga bajo demanda), cómo llegar, fotos |
| `/comunidad` | GDG Caracas, misión, organizadores, patrocinadores, enlaces oficiales |
| `/faq` | Preguntas frecuentes (con JSON-LD `FAQPage`) |
| `/asistente` | DevFest AI: agenda, speakers, recomendaciones, itinerarios, sede, FAQ |

## Desarrollo

```bash
npm install
cp .env.example .env.local   # opcional
npm run dev                  # http://localhost:3000
```

Scripts:

| Script | Uso |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` / `npm start` | Build y servidor de producción |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run validate:content` | Valida referencias y assets del contenido JSON |

## Editar contenido

Todo el contenido está en `src/content/*.json` (evento, agenda, speakers, sede, comunidad, FAQ). Los datos no confirmados se dejan en `null` y el sitio muestra "Por confirmar". Para fijar la hora de una sesión, completa `start` (`"HH:MM"`, hora de Venezuela) y `durationMinutes`; el botón de Google Calendar pasa a ser específico de esa sesión.

Ejecuta `npm run validate:content` después de editar.

## DevFest AI

Sin `GEMINI_API_KEY` el asistente funciona en **modo demostración** (búsqueda local en los JSON, sin IA generativa) y lo indica en pantalla. Con la clave, usa Gemini con la base de conocimiento construida solo desde los JSON. Detalles en [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Documentación

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): arquitectura, contenido, asistente, Firestore
- [docs/CONFIGURACION.md](docs/CONFIGURACION.md): variables, Firebase App Hosting, CI/CD, dominios
- [docs/ASSETS.md](docs/ASSETS.md): inventario de recursos gráficos
- [docs/PRUEBAS.md](docs/PRUEBAS.md): resultados de pruebas y capturas
- [docs/MIGRACION.md](docs/MIGRACION.md): migración al repositorio oficial

GDG Caracas es una comunidad independiente; las opiniones de sus organizadores y miembros no representan necesariamente la posición oficial de Google.
