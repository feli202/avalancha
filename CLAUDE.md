# Avalancha — instrucciones para Claude Code

Juego incremental web sobre una pila de arena abeliana. Versión 1.0: Capa 1 (Arena) y Capa 2 (Cristalización) completas. Estado actual: `PROGRESO.md`.

## Cómo leer la documentación

- **Leé solo los archivos de `docs/` del sistema que vas a tocar; nunca toda la documentación.** Mapa en `docs/INDICE.md`.
- `archivo/` y `docs/historial/` no se leen salvo que el usuario lo pida (SPEC originales, correcciones viejas, historia).

## Mapa

| Para… | Leé |
|---|---|
| Estructura del código, configs, build | `docs/general/arquitectura.md` |
| Colores, textos, sonido, accesibilidad | `docs/general/estilo.md` |
| Guardado, respaldos, migraciones, pase de partida | `docs/general/guardado.md` |
| fps, batería, modo ahorro | `docs/general/rendimiento.md` |
| GitHub Pages, itch, PWA, aviso de versión | `docs/general/distribucion.md` |
| Pila visual, worker, shader, marcos | `docs/capa1/pila.md` |
| Fórmulas de la Arena, precios, tiempos de la Capa 1 | `docs/capa1/economia.md` |
| Compresión e Infinito | `docs/capa1/compresion.md` |
| Tienda, revelado, ajustes, logros | `docs/capa1/interfaz.md` |
| Tabla de tiempos de la Capa 2, producción completa | `docs/capa2/bucle_y_balance.md` |
| Cristales / Red / Relicario / Estratos / Defectos / Escarcha | `docs/capa2/<sistema>.md` |
| Autocompradores y panel de Automatización | `docs/capa2/automatizacion.md` |
| Offline | `docs/capa2/offline.md` |
| Barra de capas, estética helada, guías | `docs/capa2/interfaz.md` |

## Reglas de trabajo

- Constantes de balance **solo** en `balance/config_capa1.json` (Capa 1) y `balance/config_capa2.json` (Capa 2). Nunca números de balance en el código. Los nodos de la Red, Defectos y reliquias se leen de config.
- Si un cambio toca el balance: **simulador → doc del sistema → código**. Nunca al revés (skill `balance`).
- `src/core/` es puro y determinista: sin DOM, sin `Date.now()`, sin aleatoriedad. Todo lo visual va aparte.
- Números grandes de la Capa 2 (Cristales, `s_k`, `logX`) en log10 o break_infinity.
- Textos de interfaz en español rioplatense (e inglés) solo en `src/strings/es.ts` y `en.ts`, nunca en los componentes.
- Valores como multiplicadores o notación matemática (×3, ^1,015, +0,02 a c), nunca porcentajes.
- **Pantallas sin scroll**: cada pantalla entra entera en 1366×768 y 390×844; una lista larga scrollea solo su caja.
- Escenas pesadas (Estratos, Red) se crean al entrar a su pantalla y se destruyen al salir. Nunca más de 60 fps.
- Antes de dar algo por terminado: tests en verde y mirarlo funcionando en el navegador (1366×768 y 390×844, 60 fps, nada roto en el celular).
- Al terminar una tarea, actualizá `PROGRESO.md` (corto: estado, hecho, falta, problemas) y el doc de `docs/` del sistema que cambió.
- `master` = código. `main` = solo la build publicada en GitHub Pages: nunca commitear código ni docs ahí.

## Capa 3

- La spec está en `docs/capa3/`; leé solo los archivos que nombra cada fase de `PROGRESO.md`.
- Antes de cada prompt del pulido leé docs/capa3/pulido/principios.md.
- Constantes de la Capa 3 solo en `balance/config_capa3.json`.
- Desde la 2.0 la Capa 3 es pública: lo nuevo de la Capa 3 **no** va detrás de `esBeta`. La marca de beta queda solo para la beta de la Capa 4 (`docs/capa3/beta.md`).
- Las partidas beta pueden estar más adelantadas que lo implementado: cada fase funciona con ellas, y si la partida llega más lejos que lo hecho, muestra "próximamente" sin romperse.
- Cada cambio de guardado lleva migración y test, también para partidas beta.
- Si toca el balance: primero `balance/sim_capa3.py`, después `docs/capa3`, después código.
- Números grandes en log10 o break_infinity. Nada de análisis largos de balance si no hacen falta.
- Antes de cada push: decime cómo probarlo en local y esperá mi OK.

## Comandos (en esta máquina es `python`, no `python3`)

```bash
npm run dev            # juego + panel de debug, http://localhost:5173 (preview_start "avalancha")
npm test               # tests unitarios + balance de la Capa 1
npm run test:lento     # balance completo de la Capa 2 (~45 s)
npm run test:capa3     # balance de la Capa 3 de punta a punta en el núcleo (~1,5 min)
npm run typecheck      # tsc
npx svelte-check       # tipos de los .svelte
npm run build          # dist/
python balance/sim_capa1.py              # Capa 1: atento 3 h 28 min
python balance/sim_capa2.py --robustez   # Capa 2: tarda minutos
python balance/sim_capa3.py              # Capa 3: tabla de hitos, fuentes y huecos (~30 s; --rapido ~15 s)
```

## Skills del proyecto (`.claude/skills/`)

- `balance` — correr simuladores, probe y tests de balance; orden para cambiar números.
- `publicar-pages` — publicar la build en GitHub Pages (rama `main`).
- `zip-itch` — zip para itch.io y galaxy.click y prueba con `itch-falso`.

Somos dos trabajando: hacé git pull al empezar, trabajá en una rama propia y no hagas push a main.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
