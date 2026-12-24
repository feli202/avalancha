# Arquitectura: mapa, deuda y objetivo

Numeración (desde el refactor del 2026-12-21): **Capa 1 = Arena, Capa 2 = Cristalización, Capa 3 = Fuego**. Lo escrito antes en `PROGRESO.md` e `docs/historial/` usa 0/1/2. Detalle del stack: `general/arquitectura.md`. Registro del refactor: `PROGRESO.md`, sección "Refactor y Graphify". Para ubicar código usá el grafo: `graphify query "..."`, `graphify outline <archivo>`.

## 1. Mapa

```
balance/        config_capa{1,2,3,4}.json, sim_capa{1,2,3,4}.py, probe, tune_*, ref_* (fixtures de los tests)
src/core/       núcleo compartido: state.ts (State), tick.ts, reinicios.ts, gravedad.ts (lo que la estrella de la Capa 4 potencia), valido.ts, index.ts (barrel)
src/capas/
  index.ts      CAPAS: id, nombre, prestigio, claves de estado, rutas de config/docs/sim
  capa1/        Arena:          config, formulas, shop, compress · pantallas/{Pila,Tienda} · render/{pila,pila.worker,pilaVisual,lienzo,marcos,grillas}
  capa2/        Cristalización: config, infinito, red, relicario, estratos, defectos, escarcha, offline · pantallas/{Red,Relicario,Estratos,Defectos,Escarcha,…} · render/{estratos*,embudo,redCaras,seleccion}
  capa3/        Fuego:          config, fuego, hitos, motorPagina, optica, bifurcaciones, tope · pantallas/{Fundicion,Motor*,Temple,…} · render/motorFuego
  capa4/        Vacío (beta):   config, colapso, nucleo, vacio, espacio, criticalidad, antiarena, tabla (química) · pantallas/{Entrada,Colapso,Elementos,Espacio,Criticalidad,Antiarena,MejorasMasa,Cabecera,Marca,Pregunta} · render/{color,espectro,estrella,pozo,llama,sismo,lienzo,tokens,gl}
src/guardado/   guardado.ts, migraciones.ts (registro por capa), lectores/{fuego,cristalizacion,vacio,nucleo,comun}.ts, pase, beta, historial
src/render/     compartido: paletas, miniPilas, fotos, instantanea, styles/
src/ui/         pantallas y lógica de interfaz compartidas (App, Capas, Opciones, Logros, Automatizacion, Ayuda, juego.svelte.ts = bucle y estado vivo)
src/strings/    es.ts, en.ts
docs/capa{1,2,3}/   spec por capa (docs/INDICE.md)     tests/   un archivo por sistema + linea_base, reinicios, migraciones, capas, grillas
```

Reinicios por datos (`core/reinicios.ts`): `REINICIOS.compresion` (reinicia solo su lista), `infinito`, `fundicion`, `entrada` y `colapso` (conservan solo su lista; lo demás vuelve al estado inicial). `permanentes()` sale de la tabla. Lo condicional de cada prestigio (Sedimentación, Memoria eterna, Escarcha eterna, nodos con fuego) lo aplica su función sobre `reiniciar()`.

## 2. Deuda conocida (por gravedad)

1. **Las capas de abajo conocen a las de arriba** (34 imports hacia arriba, fijados en `tests/capas.test.ts`: solo pueden bajar): `capa1/formulas` pregunta por Desborde/Metamorfosis de la capa 3, `capa2/red` por la Óptica, etc. Son además 13 ciclos de importación (`graphify cycles`). Salida: modificadores que el núcleo expone y las capas altas registran.
2. **`State` es un solo objeto plano**; `estadoInicial()` lo conoce todo. Cada campo tiene dueño en `src/capas/index.ts` (test), pero no hay un estado por capa.
3. **`deserializar` sigue siendo una función** que ordena a los lectores (el fuego se lee primero: el tope de Cristales y la Red dependen de él). Falta un lector para Arena y para la Red/Estratos/Escarcha. `guardado.ts` importa dos tipos de `ui/` (`secretos`, `avisoComunidad`).
4. **Constantes fuera de config**: `POR_MEMORIA`, `UMBRALES_TEMPLE`, `AUTOS_BETA`, números sueltos en fórmulas (`0.5 * log10(1 + temple)`, `Math.min(300, …)`). Se tocan solo con simulador primero.
5. **Archivos grandes**: `strings/es.ts` y `en.ts` (1.800 líneas c/u, mezclan las tres capas), `capa3/pantallas/Motor.svelte` (830), `capa1/render/lienzo.ts` (810), `ui/juego.svelte.ts` (700), `capa1/pantallas/Pila.svelte` (700), `capa2/pantallas/Red.svelte` (660).
6. **Duplicación por capa a mano**: `ui/automatCapas.ts`, `ui/logros.ts`, `ui/ayudaCapas.ts`, `GUIAS_C3` en `juego.svelte.ts`. Falta que cada capa aporte sus listas.
7. **Ids guardados**: los de guías (`c2_*`, `c3_*`) y las marcas de `vistos` llevan número de capa; se migraron en la versión 4 (`docs/general/guardado.md`). Los eventos de GoatCounter (`fin-capa-1`) conservan su nombre viejo.
8. **Tests**: `test:capa3` (balance de Fuego) tiene 3 fallos de ritmo anteriores al refactor (`refactor/baseline/test_capa3.txt`); `hitos_fundicion` dependía de la velocidad de la máquina (timeout de vitest 30 s).

## 3. Objetivo

- **Una capa = una carpeta** (`src/capas/capaN/`, `docs/capaN/`, `balance/*_capaN.*`) más su entrada en `CAPAS`. Receta: [NUEVA_CAPA.md](NUEVA_CAPA.md).
- **Núcleo compartido** (`src/core/`): números grandes (`break_infinity`), formateador, reinicios por datos, tick, validación. Falta mover a él los desbloqueos/hitos, guías y automatización como listas de datos que cada capa aporta, y el formateador (hoy en `ui/formato.ts`).
- **Dependencias**: `capaN` importa solo de `core/` y de capas menores. Se llega bajando el punto 2.1.
- **Guardado**: versiones y migraciones en registro (`migraciones.ts`, hecho); un lector por capa (hecho para Fuego, Cristalización y Automatización).
- **Pila**: `render/grillas.ts` nombra `cuadrada4` (implementada), `cuadrada8`, `hexagonal` y `radial` (no implementadas); el worker acepta `grilla` en el pedido.

## 4. Cómo se verifica

`bash refactor/comprobar.sh rapido|completo`: typecheck, svelte-check, `npm test`, partidas reales (`tests/linea_base.test.ts`, que también corre Compresión, Infinito, Fundición y entrar a un Defecto), build y los simuladores contra `refactor/baseline/`. La línea de base se hizo sobre `master` antes de tocar nada.
