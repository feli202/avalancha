# Pulido final de Avalancha: reglas comunes de los 7 frentes

Objetivo del dueño (Feli): que el juego enganche desde el segundo 1, se sienta caro y de calidad en cada pantalla, y no tenga nada que parezca proyecto, debug, plantilla o IA. Ya está muy trabajado: buscá lo que de verdad se nota y no rehagas lo que está bien.

## Dónde trabajás
- Tu worktree: `D:/Avalancha/.claude/worktrees/pN` (N = tu frente), rama ya creada `pulido/N-…`. Trabajá SOLO ahí, con rutas absolutas o `cd` a esa carpeta. Nunca edites `D:/Avalancha` ni otro worktree. No hagas push, ni merge, ni cambies de rama. No lances subagentes.
- Leé `CLAUDE.md` (sus reglas mandan) y solo los docs de tu sistema (mapa en `docs/INDICE.md`). `archivo/` y `docs/historial/` están prohibidos. Para ubicar código, primero `graphify query "…"`.
- NO toques `graphify-out/`, `PROGRESO.md`, `CHANGELOG.md` ni `docs/INDICE.md`: los actualiza el director al integrar (esto reemplaza lo que dice CLAUDE.md sobre eso). El doc de tu sistema sí, corto, si cambia lo que describe.

## Zonas: solo tocás lo tuyo
1 arranque: `balance/config_capa1.json`, `balance/sim_capa1.py`, `docs/capa1/`, `tests/balance.test.ts`; en `src/ui/juego.svelte.ts` las partes `condiciones`, `revelar`, guías e `invitaTocar`; el primer toque y el arranque en `src/capas/capa1/pantallas/Pila.svelte`; el componente que dibuja las guías (`src/ui/Ayuda.svelte`); en `src/strings/*` los bloques `guia`, `revelado` y `pista` de la Capa 1.
2 menús: `src/ui/` {Opciones, Titulo, Paneles, Capas, Pantalla, PestanasCapa, Estadisticas, Histograma, Logros, ComoFunciona, Automatizacion, Instalar, PaseItch, TraerPartida, PopComunidad, Comunidad, AvisoVersion, Beta, Debug}.svelte y `App.svelte` menos el bloque `header.izq`.
3 sensación: `src/ui/` {sonido, rafaga, mantener}.ts, Palabra.svelte, cursor.css, `header.izq` de App.svelte, los números animados, efectos de compra en `capa1/pantallas/Tienda.svelte` y botones de compra, las cinemáticas (Infinito, fin de capa, Fundición, Ignición, entrada a la Capa 4, Colapso, Supernova) en Pila.svelte, Colapso.svelte, Supernova.svelte y sus funciones y duraciones en `juego.svelte.ts`.
4 arte: los `<style>` y el dibujo de `src/capas/*/pantallas/*`, `src/ui/hielo.css`, `capa4/render/{vacio.css,tokens.ts}`, íconos (`iconos.ts`, IconoCapa, IconoTipo), `src/render/paletas.ts`, `src/render/styles/`, fondos (Nevada, Nebulosa, grietas), estilos globales y tokens de color.
5 rendimiento: `src/capas/*/render/**` (menos los dos de arriba), worker, `src/render/miniPilas.ts`, MiniPila, Sismografo, `ajustes.svelte.ts`, `limite.ts`, `scripts/medir-*`.
6 textos: `src/strings/es.ts` y `en.ts` (textos que ya existen, menos los del frente 1), `ui/{ayudaCapas,desglose,formato,conexiones}.ts`, `ayudas.svelte.ts`.
7 confiabilidad: `src/guardado/**`, `src/core/valido.ts`, `errores.ts`, `estadisticasAnonimas.ts`, `instalar.svelte.ts`, `version.svelte.ts`, y en `juego.svelte.ts` cargar, guardar, candado, reemplazar partida y ausencia.
Tests: cada uno los de su sistema. Si te hace falta un texto NUEVO, podés agregar la clave en es.ts y en.ts junto a las de su sección (sin tocar las existentes). Si necesitás algo de otra zona, NO lo toques: anotalo en tu informe con archivo:línea y el cambio exacto (o el parche).

## Lo que no se puede romper
- El balance no cambia: `git diff` de `balance/config_*.json` vacío (salvo frente 1, y solo el arranque). `tests/linea_base.test.ts` pasa sin regenerar `refactor/baseline/partidas.json`.
- Textos solo en `src/strings/`, rioplatense e inglés; multiplicadores, nunca porcentajes. Pantallas sin scroll de página en 1366×768, 390×844 y 360×640. Reducir destellos y Reducir movimiento se respetan. Nunca más de 60 fps ni 3 destellos por segundo.
- Lo de la Capa 4 (y lo que está hoy) sigue detrás de `esBeta()`: no abras ni cierres nada.
- Los ids y nombres guardados no cambian sin migración.

## La máquina tiene MUY poca memoria (ya se cayeron procesos): turno obligatorio
Todo lo pesado (navegador, vitest, svelte-check, tsc, build, simuladores) va de a uno en toda la máquina, con:
  `bash D:/cache/claude-tmp/claude/s/777146592836/scratchpad/turno.sh <comando>`
Espera su turno solo y corta a los 5,5 min. Lanzalo con `run_in_background: true` y seguí leyendo o editando mientras tanto; nunca dejes un servidor o un navegador abierto ni corras lo pesado fuera del turno. Mientras trabajás, solo los tests de lo que tocaste (`npx vitest run tests/x.test.ts`) y capturas filtradas.
Para mirar el juego: `node scripts/capturas-pulido.mjs local <carpeta absoluta> <pc|celu|chico> <regexp>` levanta su propio servidor y lo cierra. Un tamaño por vez. Con filtro que empieza con un dígito corre solo ese grupo: 0 título y primer minuto, 1 Capa 1, paneles y ajustes, 2 Capa 2, 3 Capa 3, 4 volver tras 3 h. La Capa 4: `scripts/revisar-capa4.mjs` (necesita url). Scripts propios de Playwright: copiá ese patrón (`playwright-core`, canal msedge, `createServer` de vite en el mismo proceso), en tu carpeta del scratchpad, que terminen en alrededor de un minuto y cierren todo.
El "antes" está en `D:/Avalancha/capturas/pulido/antes/<pantalla>-<pc|celu|chico>.png`; tu "después" va a `D:/Avalancha/capturas/pulido/fN/`. MIRÁ las capturas (Read) y juzgalas con ojo de director de arte; no alcanza con que existan.

## Al terminar
1. Por turno, de a uno: `npm run typecheck`, `npx svelte-check --threshold error`, `npm test`, `npm run build`. Si un test falla por un timeout con la máquina cargada, repetilo solo; no lo escondas.
2. Capturas de lo que tocaste en los tres tamaños.
3. Commits chicos en tu rama, mensajes en español, terminados con la línea: `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`
4. Informe final corto: qué cambió (lista), qué verificaste y con qué resultado real, qué quedó pendiente y por qué, y qué pedís de otras zonas (archivo:línea y cambio exacto). No digas que algo anda si no lo viste.

El código más corto que resuelva el problema: reusá lo que hay, sin dependencias nuevas ni abstracciones de más.

# Estado y hallazgos por frente (para retomar)
Los frentes se cortaron el 2026-12-27 por límite de uso, recién empezados. Los WIP de las ramas `pulido/N-…` están sin probar.
1. Tienda, guía, aviso y logro salen juntos a los 2 s sin tocar nada; `invitaTocar` se apaga con la tienda (debe durar hasta el primer toque). Huecos: 1:45–2:52, 2:52–4:28, 5:03–10:00, 10:00–15:41. Compresión 1 a las 5:03 (bien). El Infinito queda en 192 min ±2.
2. Ajustes abre en Aspecto y "Juego" mezcla todo; cabeceras de paneles distintas; doble recuadro de foco; versión larga en Créditos; "E1 ×10^9,2" en el regreso; porcentajes en Estadísticas; Teclado en el celular.
3. Cinemáticas con `setTimeout` sueltos, no salteables (Fundición, 6 s siempre): saltear debe cobrar una sola vez, con test. Números a saltos de 10 Hz.
4. Avisos de logro sobre Fundir (20-arena-c2); Escarcha cerrada vacía; Defectos corrido; Relicario apretado; Motor cargado; nombres de la Red chicos en PC; `text-shadow` repetido.
5. Medir destellos y trabajo sin verse; control de 44 px y textos pisados en todas las pantallas; `calma` = Reducir destellos, `reducirDestellos` = Reducir movimiento.
6. Jerga ("hito de la 1.1"), paridad es/en, tooltips que faltan.
7. Matriz de guardados por etapa; ¿algún camino pisa el único guardado bueno?
Después: integrar de a uno con `refactor/comprobar.sh`, y dos rondas de revisor con ojos nuevos.
