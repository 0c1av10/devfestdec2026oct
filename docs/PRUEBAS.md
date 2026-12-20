# Resultados de pruebas

Fecha: 2026-12-04. Build de producción (`npm run build && npm start`) en local.

## Comprobaciones automáticas

| Prueba | Resultado |
| --- | --- |
| `npm run lint` | Sin errores |
| `npm run typecheck` | Sin errores |
| `npm run validate:content` | OK: 8 sesiones, 8 speakers |
| `npm run build` | OK; 15 rutas, todas estáticas salvo `/api/assistant` |

## Lighthouse 12 (móvil, throttling por defecto)

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --- | --- | --- | --- | --- |
| `/` | 98 | 100 | 100 | 100 |
| `/agenda` | 95 | 100 | 100 | 100 |
| `/speakers` | 95 | 100 | 100 | 100 |
| `/sede` | 95 | 100 | 100 | 100 |
| `/comunidad` | 95 | 100 | 100 | 100 |
| `/faq` | 95 | 100 | 100 | 100 |
| `/asistente` | 95 | 100 | 100 | 100 |

Inicio (móvil): LCP 2.5 s, CLS 0, TBT 60 ms.

## API del asistente

| Caso | Resultado |
| --- | --- |
| `GET /api/assistant` sin clave | `{"mode":"demo"}` |
| "¿Qué workshops hay?" (demo) | Devuelve las 3 sesiones con formato workshop |
| 7 solicitudes seguidas desde una IP | 6 × 200, 7.ª → 429 con `Retry-After` |
| Cambiar la IP izquierda de `X-Forwarded-For` en cada solicitud | Sigue en 429 a la 7.ª (usa la IP del proxy) |
| Cuerpo de 20 kB (con y sin `Content-Length`) | 413 |
| "IA" (demo) | Devuelve sesiones con tema IA |
| Mensajes vacíos | 400 |

No se probó con Gemini real: no hay `GEMINI_API_KEY` en este entorno.

## Capturas

Escritorio 1440 px, iPhone 390 px y Android 412 px en `docs/screenshots/`.

| Escritorio | iPhone | Android |
| --- | --- | --- |
| ![](screenshots/desktop-inicio.jpg) | ![](screenshots/iphone-inicio.jpg) | ![](screenshots/android-inicio.jpg) |
