# Receta: agregar una capa (Capa N)

Todo lo de una capa vive en cuatro carpetas con su número: `src/capas/capaN/`, `docs/capaN/`, `balance/*_capaN.*`, y sus tests en `tests/`. Orden fijo: **simulador → doc → código** (skill `balance`). Lo nuevo va detrás de `esBeta()` hasta que Feli diga que sale. Nada de push sin su OK.

1. **Doc y simulador primero.** `docs/capaN/` (spec corta, un archivo por sistema) y `balance/sim_capaN.py` + `balance/config_capaN.json` (única fuente de constantes). Que el simulador dé la tabla de tiempos objetivo antes de escribir TypeScript.
2. **Config.** `src/capas/capaN/config.ts`: importa el JSON, lo tipa y exporta `CFGN` (nadie más importa el JSON). Sumá `export * from '../capas/capaN/config'` a `src/core/index.ts`.
3. **Estado.** Campos nuevos en `State` (`core/state.ts`) y en `estadoInicial()`. Poné cada clave en el `estado` de su capa en `src/capas/index.ts` (un test falla si una clave no tiene dueño).
4. **Reinicio.** Agregá el prestigio de la capa a `core/reinicios.ts`: `REINICIOS.<prestigio>` con la lista de lo que conserva. En los prestigios de las capas de abajo, agregá las claves nuevas a `conserva` (o dejalas afuera si la capa nueva las reinicia a propósito). Su función de prestigio usa `reiniciar('<prestigio>', s)` y aplica solo lo condicional. Test: `tests/reinicios.test.ts` y, con las partidas reales, `tests/linea_base.test.ts`.
5. **Núcleo de la capa.** Lógica pura en `src/capas/capaN/*.ts` (sin DOM, sin `Date.now()`, sin azar). Solo importa de `core/` y de capas con número **menor**; lo que necesite de las de arriba, que lo registre la de arriba. Tick: sumá su paso a `core/tick.ts`.
6. **Guardado.** Un lector en `src/guardado/lectores/<capa>.ts` (valida rangos de su parte del estado; `deserializar` lo llama) y, solo si renombrás o derivás algo, una migración en `guardado/migraciones.ts` (subí `VERSION`). Test en `tests/migraciones.test.ts`; las partidas beta también (regla de CLAUDE.md).
7. **Pantallas y render.** Componentes Svelte en `src/capas/capaN/pantallas/`, escenas pesadas en `render/` (se crean al entrar y se destruyen al salir). Textos en `src/strings/es.ts` y `en.ts`, nunca en el componente. Cada pantalla entra entera en 1366×768 y 390×844.
8. **Hitos, guías, logros, automatización.** Datos en la config; guías con ids `c<N>_*` (se guardan en `vistos`); logros en `ui/logros.ts`; autocompradores en `ui/automatCapas.ts`.
9. **Registro.** Entrada en `CAPAS` (`src/capas/index.ts`): id, nombre, prestigio, claves de estado, rutas de config, docs y simulador.
10. **Cerrar.** `bash refactor/comprobar.sh completo` (todo igual a la línea de base salvo lo que cambiaste a propósito), `graphify update .`, `PROGRESO.md` y los docs. Probar en el navegador a 1366×768 y 390×844 y esperar el OK de Feli antes del push.

La línea de base del refactor (`refactor/baseline/`) se regenera solo si el cambio de números es intencional.
