# Kit de itch.io, versión 3.0

- `description_en.html` y `devlog_3.0_en.html`: los textos. `{{nombre}}` es una imagen de `branding/`, `gifs/` o `screenshots/`.
- `branding/`: portada, banner, fondo, tapa del juego, una tira por capa y botones. Salen de `node scripts/graficos-itch.mjs`: solo capturas del juego, su logo y su tipografía.
- `gifs/`: `node scripts/gif-inicio.mjs` (primer minuto) y `scripts/capturas-itch-capa4.mjs` (Colapso).
- Las capturas (`crudas/`, `gifs/`, `screenshots/`) no van a git: `scripts/capturas-pulido.mjs` con tamaño `itch` y `en-US`, y `scripts/capturas-itch-capa4.mjs`.
- `devlog_3.0.3_en.html`: devlog de la 3.0.3 (Reddit); su imagen es `screenshots/3.0.3-colors-1366x768.png`.
- Zip: `npm run build` y `python scripts/zip.py release/3.0/avalancha-web.zip` (skill `zip-itch`).
