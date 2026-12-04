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
