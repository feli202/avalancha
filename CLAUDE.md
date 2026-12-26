# Avalancha — instrucciones para Claude Code

Juego incremental web sobre una pila de arena abeliana. **Capa 1 = Arena, Capa 2 = Cristalización, Capa 3 = Fuego** (en código, carpetas, docs y textos; lo viejo de `PROGRESO.md` usa 0/1/2). Estado: `PROGRESO.md`.

## Cómo ubicarte (ahorrá créditos)
- **Primero el grafo** (`graphify-out/`): `graphify query "<pregunta>"`, `graphify def|callers|outline <nombre|archivo>`; abrí archivos solo en las líneas que apunta. **Obligatorio: al terminar de cambiar código (y antes de commitear), correr `graphify update .`** (sin costo, sin IA) y commitear `graphify-out/` junto con el cambio. Si hay un `graph.json` viejo, actualizalo antes de usarlo.
- Leé solo los `docs/` del sistema que vas a tocar (mapa en `docs/INDICE.md`, arquitectura en `docs/ARQUITECTURA.md`). `archivo/` y `docs/historial/` no se leen salvo pedido. No leas toda la documentación.

## Dónde está cada cosa
- `src/capas/capaN/` = lógica, config, `pantallas/` y `render/` de la capa N; `src/capas/index.ts` = registro (`CAPAS`). `src/core/` = núcleo compartido (`State`, `tick`, `reinicios`). `src/guardado/` = guardado (`migraciones.ts`, `lectores/`). `src/ui/` = interfaz compartida. `src/strings/` = todos los textos.
- Balance: `balance/config_capaN.json` (única fuente de constantes), simulador `balance/sim_capaN.py`, spec `docs/capaN/`.
- **Agregar una capa**: seguí `docs/NUEVA_CAPA.md` (una carpeta por capa + entrada en `CAPAS`).

## Reglas
- Balance: **simulador → doc de `docs/capaN/` → código** (skill `balance`); constantes solo en `config_capaN.json`, nunca números de balance en el código. Nunca cambies números "para que dé".
- `src/core/` y la lógica de las capas son puros y deterministas: sin DOM, `Date.now()` ni azar. Una capa solo importa de `core/` y de capas con número menor (`tests/capas.test.ts` fija la deuda).
- Reinicios: solo en `src/core/reinicios.ts`. Guardado: cada cambio lleva migración (si renombra o deriva) y test, también para partidas beta.
- Lo nuevo va detrás de `esBeta()` hasta que Feli diga que sale. Números grandes en log10 o break_infinity.
- Textos de interfaz en español rioplatense (e inglés) solo en `src/strings/es.ts` y `en.ts`. Multiplicadores o notación matemática (×3, ^1,015), nunca porcentajes.
- **Pantallas sin scroll**: entran enteras en 1366×768 y 390×844; una lista larga scrollea solo su caja. Escenas pesadas (Estratos, Red) se crean al entrar y se destruyen al salir. Nunca más de 60 fps.
- Antes de dar algo por terminado: `bash refactor/comprobar.sh rapido` (tests, partidas reales, build, sims = línea de base) y mirarlo en el navegador (1366×768 y 390×844). Al terminar actualizá `PROGRESO.md` (corto) y el doc del sistema.
- Somos dos: `git pull` al empezar, rama propia. `master` = código; `main` = solo la build publicada (skill `publicar-pages`). **Antes de cada push: decile a Feli cómo probarlo en local y esperá su OK.**

## Comandos (en esta máquina es `python`, no `python3`)
`npm run dev` (http://localhost:5173) · `npm test` · `npm run test:capa2` (~45 s) · `npm run test:capa3` (~10 min; 2 fallos de ritmo conocidos) · `npm run test:capa4` (~60 min; 1 fallo de ritmo conocido, `docs/capa4/ritmo.md`) · `npm run typecheck` · `npx svelte-check` · `npm run build` · `python balance/sim_capa1.py|sim_capa2.py|sim_capa3.py`

Skills: `balance`, `publicar-pages`, `zip-itch` (`.claude/skills/`).

## graphify
- Con `graphify-out/graph.json` presente, usalo antes de grep o de leer fuentes; pasale esta regla a todo subagente que explore código. `GRAPH_REPORT.md` solo para una revisión amplia de arquitectura. Un `graph.json` que cambia entero en cada build es normal en un PR.
