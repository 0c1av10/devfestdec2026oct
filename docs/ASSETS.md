# Inventario de recursos gráficos

Fuente: paquete `DevFest_Web_Assets` entregado por la organización y GDG Caracas. No se crearon logos ni fotos alternativas.

| Archivo publicado | Origen | Tratamiento | Uso |
| --- | --- | --- | --- |
| `public/brand/df26-sticker-gdg-caracas.svg` | `01_marca_logos/DF26-Sticker-Rectangle-GDGCaracas.svg` | Sin cambios | Inicio |
| `public/brand/gdg-logo.svg` | Mismo SVG | Solo el isotipo `< >` de Google Developer Groups, nuevo `viewBox` | Footer, comunidad, favicon |
| `public/og.png` | Sticker SVG | Rasterizado sobre `#F0F0F0`, 1200×630 | Open Graph / redes |
| `public/venue/1-calder.webp` | `03_sede_fotos/gdg-caracas-1-calder.png` | WebP 900×900 | Sede |
| `public/venue/2-plaza.webp` | `03_sede_fotos/gdg-caracas-2-plaza.png` | WebP 900×900 | Inicio, sede |
| `public/venue/3-escuela.webp` | `03_sede_fotos/gdg-caracas-3-escuela.png` | WebP 900×900 | Sede |
| `public/speakers/andre-izarra.webp` | `02_speakers/retratos/andre-izarra.jpg` | WebP recortado 4:5 | Speakers |
| `public/speakers/santiago-ramirez.webp` | `02_speakers/retratos/santiago-ramirez.jpg` | WebP recortado 4:5 | Speakers |
| `public/speakers/anthony-pena.webp` | `02_speakers/tarjetas/speaker-anthony-pena.png` | Recorte de la foto dentro de la tarjeta oficial | Speakers |
| `public/speakers/paulo-riveiro.webp` | Foto enviada por la organización (chat, 2026-12-07) | WebP recortado 3:4 | Speakers, agenda |
| `public/speakers/kevin-bravo.webp` | Foto enviada por la organización (chat, 2026-12-07) | WebP recortado 3:4 | Speakers, agenda |
| `public/speakers/josue-guedez.webp` | Foto enviada por la organización (chat, 2026-12-07) | WebP 3:4 | Speakers, agenda |
| `public/speakers/david-jaimes.webp` | Avatar del speaker en la página oficial del evento en gdg.community.dev (360×360) | WebP 3:4 | Speakers, agenda |
| `public/speakers/yaskelly-yedra.webp` | Foto enviada por la organización (chat, 2026-12-07) | WebP recortado 3:4 | Speakers, agenda |
| `public/agenda/agenda-devfest-caracas-2026.{png,webp}` | Agenda oficial publicada en gdg.community.dev (2100×1190) | PNG original + WebP | Agenda |
| `public/facilitators/*.webp` | Avatares de la sección Facilitators de la página oficial del evento en gdg.community.dev | WebP cuadrado | Speakers |
| `src/fonts/GoogleSansFlex-latin.woff2` | Google Fonts | Subset latin | Tipografía principal |

Las llaves `{ }` del componente `Brace` usan los trazados exactos del sticker oficial.

## Identidad

- Fondo `#F0F0F0`, texto `#1C1D1D`.
- Llaves rosa `#FED7D7` / `#FF73B0` y verde menta `#CFE7CB`; píldora `2026` celeste `#B8EEF8`; figuras amarillas `#FEE5A4`.
- Colores Google (rojo, azul, verde, amarillo) solo dentro del logo GDG.
- Google Sans Flex (texto), Google Sans Code (datos, horas).

## No publicado (privado o no apto)

- `07_contactos_privado/` (contactos y chat): **no publicar**.
- `04_fotos_chat/` y `05_stickers/`: solo referencia.
- `02_speakers/badges_pdf/`: credenciales internas.
- `DF26-Shirt-Artwork.png` y `DF26-Bevy-Event-Thumbnail-Editable Location.jpg`: contienen el texto de plantilla "Editable Location".

## Pendiente

Fotos de Yaskelly Yedra, Paulo Riveiro, David Jaimes, Josue Guedez y Kevin Bravo (se muestran iniciales con "Foto por confirmar"). Logos de patrocinadores.

## Logos de tecnologías de Google (inicio)

La franja "Tecnologías de Google para developers" muestra productos actuales de Google. Las marcas pertenecen a Google LLC; se muestran solo como referencia a las tecnologías del ecosistema, con su nombre al lado.

| Archivo | Fuente oficial |
| --- | --- |
| `public/tech/gemini.webp`, `ai-studio.webp`, `jules.webp`, `notebooklm.webp` | `www.gstatic.com/images/branding/productlogos/<producto>/v1/` (reducidos a 96 px) |
| `public/tech/antigravity.webp` | `antigravity.google/assets/image/antigravity-logo.png` |
| `public/tech/adk.webp` | `adk.dev/assets/agent-development-kit.png` |
| `public/tech/gemma.svg` | Logo de Gemma del sitio de Google DeepMind (`storage.googleapis.com/gdm-deepmind-com-prod-public`) |
| Firebase, Google Cloud, Android, Flutter, Kaggle | Trazados de [Simple Icons](https://simpleicons.org) (paquete `simple-icons`, CC0) |
