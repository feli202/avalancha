# Distribución: web, PWA, versión, comunidad

Procedimientos paso a paso: skills `/publicar-pages` y `/zip-itch` (`.claude/skills/`). Checklist de lanzamiento de la 1.0: `release/CHECKLIST.md`.

## Dónde está

- **GitHub Pages**: https://feli202.github.io/avalancha/ — rama `main` del repo `feli202/avalancha` con **solo la build** (`dist/*` + `.nojekyll`). El código fuente va en `master`.
- **itch.io**: https://exponent-games.itch.io/avalanche (zip `release/2.0/avalancha-web.zip`, rutas con `/`, `scripts/zip.py`).
- **galaxy.click**: zip en inglés `release/galaxy/avalancha-galaxy-en.zip` (sus reglas piden zip, no embed).
- Discord: https://discord.gg/8qEt7E6AV. Textos de tiendas y redes: `release/`.

## Aviso de versión nueva (`src/version.svelte.ts`)

Sin service worker. Cada build deja `version.json` (fecha y commit); se consulta al abrir, al volver a la pestaña y cada 10 min. Si cambió: "Versión 2.0: llega la Capa 3, Fuego…" (`txt.version.hay`; volver a "Hay una versión nueva" en la próxima) → Actualizar (guarda, desregistra service workers, abre `?v=<versión>`). En itch.io no hay `version.json` y no hace nada. `<meta http-equiv="Cache-Control" content="no-cache">`.

## PWA (`public/manifest.webmanifest`)

`display: standalone`, `id`/`start_url`/`scope` = `./`, fondo y tema `#07080f`. Íconos de una pila real (`scripts/iconos.mjs`, con `npm run dev` corriendo): 192/512 `any` y `maskable`, `apple-touch-icon.png` 180. iOS: meta tags, `viewport-fit=cover`, safe areas en `#app`.

Tarjeta "Instalá Avalancha como app" (`Instalar.svelte`): una vez por dispositivo, **solo en celular/tablet** (`esMovil()`), no sale instalada. Chrome/Edge: `beforeinstallprompt` → `prompt()`; iPhone: pasos con íconos y copiar la partida; dentro de itch.io: lleva a GitHub con el pase de partida ([guardado.md](guardado.md)).

## itch.io: detalles técnicos

- itch sirve los gzip con `Content-Encoding: gzip` (por eso `fotos.ts` detecta la firma).
- `scripts/itch-falso.mjs dist 4180` imita itch (subcarpeta, iframe de otro origen, gzip). Config1 `itch-falso` en `.claude/launch.json`.
- Diseño apaisado chico para el reproductor de 640×360. El juego no tiene botón propio de pantalla completa.
- Capturas de la página: `scripts/capturas-itch.mjs` (1.0, `marketing/itch/`) y `scripts/capturas-capa3.mjs` (Capa 3 beta, Playwright + Edge, `marketing/itch/capa3/`). El de la Capa 3 necesita partidas beta reales del bot (`jugar2` de `tests/balance_capa3.test.ts` guardadas con `serializar` y la marca de beta); con `revisar` mide scroll y textos cortados en 390×844, 360×640, 1366×768 y 1920×1080.

## Comunidad y estadísticas

- `src/comunidad.ts`: Discord, itch.io, sitio. Donaciones (`APOYAR`, itch.io). Pop-up de comunidad a la 1 h y a las 2 h de juego activo, y el de donaciones a las 3 h.
- GoatCounter (sin cookies, respeta Do Not Track, apagable): apagado mientras `GOATCOUNTER` esté vacío. Eventos puros en `estadisticasAnonimas.ts`. Política: `public/privacidad.html`. No se manda nada hasta que el jugador elige en la tarjeta del título (una vez; también los que venían: ajuste `estadisticasElegidas`); con Do Not Track no se pregunta y no se manda. Se cambia en Ajustes → Juego.
