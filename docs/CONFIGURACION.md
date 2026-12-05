# Configuración y despliegue

No se ha desplegado nada públicamente. Esta guía deja todo listo para cuando la organización lo autorice.

## Variables de entorno

| Variable | Dónde | Uso |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | build + runtime | URL canónica, sitemap, Open Graph |
| `NEXT_PUBLIC_GA_ID` | build | Google Analytics 4 (opcional) |
| `GEMINI_API_KEY` | runtime, **secreto** | DevFest AI con Gemini; sin ella, modo demostración |
| `GEMINI_MODEL` | runtime | Por defecto `gemini-2.5-flash` |
| `ASSISTANT_RATE_PER_MINUTE` | runtime | Por defecto 6 |
| `ASSISTANT_RATE_PER_DAY` | runtime | Por defecto 60 |
| `ASSISTANT_TRUSTED_PROXY_HOPS` | runtime | Proxies de confianza que agregan IP a `X-Forwarded-For` (por defecto 1; `apphosting.yaml` usa 2 porque el balanceador de Google añade `<cliente>, <balanceador>`). Si todos reciben 429 a la vez, revisa este valor. El límite usa la IP que agrega el último proxy de confianza, nunca la que manda el cliente |
| `GOOGLE_SITE_VERIFICATION` | build | Token de Google Search Console (método etiqueta HTML); opcional |

Local: copiar `.env.example` a `.env.local` (ignorado por git).

## Firebase App Hosting

Archivos: `apphosting.yaml` (base/producción) y `apphosting.dev.yaml` (entorno `dev`).

1. Crear proyecto Firebase (plan Blaze) y habilitar App Hosting.
2. `npm i -g firebase-tools && firebase login`
3. Crear backends conectados a GitHub:
   - Producción: `firebase apphosting:backends:create --project <proyecto>` → rama `main`, directorio raíz `/`.
   - Desarrollo: otro backend con rama `develop` y, en la consola, *Environment name* = `dev` (usa `apphosting.dev.yaml`).
4. Secreto de Gemini: `firebase apphosting:secrets:set gemini-api-key` y descomentar el bloque `GEMINI_API_KEY` en `apphosting.yaml`. Conceder acceso: `firebase apphosting:secrets:grantaccess gemini-api-key --backend <backend>`.
5. Actualizar `NEXT_PUBLIC_SITE_URL` en ambos YAML con el dominio real (hoy figura como por confirmar).

Cada push a la rama conectada genera un rollout automático.

## Dominio

En la consola de App Hosting → *Settings → Domains* → *Add custom domain*. Crear los registros DNS (A/TXT) que indique Firebase en el proveedor del dominio. El certificado TLS se emite automáticamente.

## Gemini API

Obtener la clave en Google AI Studio (proyecto de GDG Caracas). Restringirla a la API Generative Language y definir cuotas en Google Cloud Console.

## CI

`.github/workflows/ci.yml` ejecuta en cada PR y push a `main`: `npm ci`, lint, typecheck, `validate:content` y build. El despliegue lo hace App Hosting; CI no necesita credenciales.

Ramas sugeridas: `main` (producción), `develop` (dev), ramas de trabajo por PR.

## Vercel (despliegue actual)

- Proyecto `devfest-caracas-2026` (equipo `octavios-projects-ec13d0cf`): https://devfest-caracas-2026.vercel.app
- Variable de producción: `NEXT_PUBLIC_SITE_URL=https://devfest-caracas-2026.vercel.app`. Sin ella, `SITE_URL` usa `VERCEL_PROJECT_PRODUCTION_URL`.
- Vercel reescribe `X-Forwarded-For` con la IP del cliente, así que `ASSISTANT_TRUSTED_PROXY_HOPS=1` (valor por defecto) es correcto.
- El límite del asistente vive en memoria de cada instancia serverless; para un límite global usa un almacén compartido (p. ej. Upstash/Firestore).
- Desplegado con la CLI (`vercel deploy --prod`). Para despliegues automáticos, conecta el repo en Project → Settings → Git.

## Buscadores y LLMs

- `robots.txt` permite todo salvo `/api/` y enlaza `sitemap.xml`.
- `llms.txt` y `llms-full.txt` se generan desde los JSON, igual que el sitio.
- El inicio publica JSON-LD `Event` (fecha, sede, modalidad híbrida, gratuito) y la FAQ publica `FAQPage`.
- Google: en [Search Console](https://search.google.com/search-console) agrega la propiedad con prefijo de URL, elige "Etiqueta HTML", copia el valor de `content` en `GOOGLE_SITE_VERIFICATION` (Vercel → Settings → Environment Variables), vuelve a desplegar, verifica y envía `sitemap.xml`.
