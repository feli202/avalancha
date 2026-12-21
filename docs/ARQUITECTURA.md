# Arquitectura: diagnóstico y objetivo (refactor-escalable)

Escrito con el grafo (`graphify-out/`, 3.366 nodos) el 2026-12-21. Lo que ya se hizo está en `PROGRESO.md`, sección "Refactor y Graphify". Detalle de la arquitectura vigente del stack: `docs/general/arquitectura.md`.

## 1. Mapa actual

| Carpeta | Qué es | Conoce capas |
|---|---|---|
| `balance/` | `config.json` (Arena), `config_capa1.json` (Cristalización), `config_capa2.json` (Fuego); simuladores `sim*.py`, `probe.py`, `tune*.py` | sí, uno por capa |
| `src/core/` | Lógica pura (sin DOM ni reloj): 24 archivos, ~2.500 líneas, **todas las capas mezcladas** y re-exportadas por `index.ts` | mezcla |
| `src/guardado/` | Guardado, respaldos, pase de partida, beta, historial | mezcla (`guardado.ts`) |
| `src/render/` | Pila visual (worker WebGL), Estratos, Motor de fuego, Red | por sistema |
| `src/ui/` | 45 `.svelte` y ~30 `.ts`: pantallas, `juego.svelte.ts` (estado vivo, 700 líneas) | por sistema |
| `src/strings/` | `es.ts` y `en.ts` (1.800 líneas cada uno, todo el juego) | mezcla |
| `tests/` | 70 archivos de test + `fixtures/` | por sistema |
| `docs/` | `general/`, `capa0/`, `capa1/`, `capa2/` (spec) | uno por capa |

Dónde vive cada sistema (nombres de código actuales; el juego muestra Capa 1 = Arena, 2 = Cristalización, 3 = Fuego):

- **Capa 0, Arena**: `core/{config,formulas,shop,compress,tick}.ts`; `render/{pila,pila.worker,pilaVisual,lienzo,marcos,embudo}.ts`; `ui/{Pila,Tienda,Automatizacion}.svelte`.
- **Capa 1, Cristalización**: `core/{config1,infinito,red,relicario,estratos,defectos,escarcha,offline,tope}.ts`; `render/{estratos*,redCaras,miniPilas}.ts`; `ui/{Red,Relicario,Estratos,Defectos,Escarcha}.svelte`.
- **Capa 2, Fuego**: `core/{config2,fuego,hitos,motorPagina,optica,bifurcaciones}.ts`; `render/motorFuego.ts`; `ui/{Fundicion,Motor*,Temple,ParedBrasas,PiezaOptica}.svelte`.
- **Transversal**: `core/state.ts` (el `State` entero), `guardado/`, `ui/juego.svelte.ts`, `ui/{logros,ayudas*,ajustes*,sonido,formato}.ts`.

## 2. Problemas para escalar, por gravedad

1. **Los reinicios están escritos a mano en 4 lugares** (`reiniciarArena` en `infinito.ts`, `comprimir` en `compress.ts`, `fundir` en `fuego.ts`, `entrarDefecto`). Cada uno lista a mano qué conserva (`const { auto, automat, … } = s`). Una capa nueva obliga a tocar los tres anteriores y es fácil olvidar un campo (se pierde progreso en silencio).
2. **`State` es un solo objeto plano con campos de las 3 capas** y `estadoInicial()` (99 aristas, el nodo más conectado) lo conoce todo. No hay "la parte de la Capa 3 del estado".
3. **`guardado.ts` (342 líneas)**: `deserializar` valida y recompone campo por campo las tres capas en una sola función; las migraciones están dentro de `migrar()` con `if (version === n)` sueltos; el módulo importa de `ui/` (`secretos`, `avisoComunidad`) — dependencia al revés. Agregar una capa = editar esta función y `MODELO`.
4. **Ciclos de importación en `core/`** (13): `fuego ↔ formulas`, `fuego ↔ estratos`, `fuego → hitos → formulas`, `relicario → fuego`. La Capa 1 (Arena) importa de la Capa 3 (Fuego) (p. ej. `formulas.ts` pregunta por `desborde`/`metamorfosis`): las capas bajas conocen a las altas.
5. **Todo `core/` re-exportado desde un solo `index.ts`**: nadie sabe de qué capa es lo que importa; no hay frontera para chequear.
6. **Constantes fuera de config**: `POR_MEMORIA`, `UMBRALES_TEMPLE`, `AUTOS_BETA` y números sueltos en fórmulas (`0.5 * log10(1 + temple)`, `Math.min(300, …)`, `x * 60`). Documentado, no corregido en este refactor (tocarlo exige simulador primero).
7. **Archivos grandes**: `strings/es.ts` y `en.ts` (1.800 líneas), `ui/Motor.svelte` (832), `render/lienzo.ts` (814), `ui/juego.svelte.ts` (700), `ui/Pila.svelte` (701), `ui/Red.svelte` (660).
8. **Numeración doble**: código y carpetas con Capa 0/1/2, juego y strings con 1/2/3; `CFG`, `CFG1`, `CFG2`, `config_capa1.json`, `docs/capa0…`. Cada lectura necesita traducir.
9. **La pila asume 4 vecinos y umbral 4** (`render/pila.ts`) sin interfaz de grilla.
10. **Tests**: faltaba una línea de base de partidas reales (ahora `tests/linea_base.test.ts`); `balance_capa2.test.ts` tiene 3 fallos de ritmo anteriores al refactor (ver `PROGRESO.md`); un test dependía del tiempo de la máquina (`hitos_fundicion`, timeout de 5 s: ahora 30 s).
11. **Duplicación**: autocompradores y logros listan por capa a mano en `ui/automatCapas.ts`, `ui/logros.ts`, `ui/ayudaCapas.ts`.

## 3. Arquitectura objetivo

### 3.1 Una carpeta por capa

```
src/capas/
  tipos.ts            interfaz Capa (abajo) + registro
  capa1/              Arena        (config, nucleo, pantallas, guias, logros, docs, sim)
  capa2/              Cristalización
  capa3/              Fuego
  index.ts            CAPAS = [capa1, capa2, capa3]
```
Cada carpeta exporta un objeto `Capa`:
```ts
interface Capa {
  id: 1 | 2 | 3; nombre: string                // "Arena"
  config: unknown                              // el JSON de balance/capaN/config.json
  estadoInicial(): Partial<State>              // su parte del estado
  leer(crudo: any, base: Partial<State>): Partial<State>   // validar el guardado (su parte)
  migraciones: Record<number, (d:any)=>any>    // versión → paso, solo de lo suyo
  reinicios: Record<string, Reinicio>          // qué hace cada prestigio con SU parte
  hitos / logros / guias / automatizacion      // listas de datos
  pantallas: …                                 // componentes Svelte que registra
}
```
Agregar una capa = crear `src/capas/capaN/`, `balance/capaN/`, `docs/capaN/`, `tests/capaN/` y sumarla a `CAPAS`. Receta: `docs/NUEVA_CAPA.md`.

### 3.2 Núcleo compartido (`src/nucleo/`)

- números grandes (`break_infinity`) y formateador (`formato.ts`, hoy en `ui/`);
- **pipeline de reinicios por datos** (`nucleo/reinicios.ts`): cada prestigio es `{ id, reinicia: [claves], conserva: [claves], permanente: [claves], aplicar? }`. `reiniciar(s, 'compresion' | 'infinito' | 'fundicion' | 'defecto')` arma el estado a partir de la tabla: no hay otra lista de "qué se conserva";
- desbloqueos e hitos (`hitos.ts`), guías (`ayudas`), automatización (`autoDisponible`) como listas de datos que cada capa aporta;
- **guardado con versiones y migraciones por capa**: `guardado/migraciones.ts` es un registro `{ version, capa, paso }`; cada capa lee su parte (`leer`);
- reloj y offline.

Regla de dependencias (se verifica con `graphify cycles` y un test): `capaN` solo importa de `nucleo` y de capas con número menor. Lo que la Capa 1 necesita saber de la 3 (Desborde, Metamorfosis…) entra por **modificadores** que el núcleo expone (`mods.cascadaMax`, …) y que las capas altas registran.

### 3.3 Worker de la pila para otras grillas

`render/grillas.ts`: `interface Grilla { id; vecinos(i): number[]; umbral: number; sumidero(...) }`. Hoy solo `cuadrada4` (la actual, sin cambios de rendimiento: el ciclo caliente sigue especializado). El worker recibe `grilla` en su mensaje de arranque; `8vecinos`, `hexagonal`, `radial` quedan nombradas y lanzan "no implementada". El estado de la pila (`Uint8Array`) no cambia.

### 3.4 Numeración unificada

Capa 1 = Arena, 2 = Cristalización, 3 = Fuego en carpetas, nombres (`CFG1/2/3`, `config_capa1/2/3.json`), docs y comentarios. El guardado casi no lleva números de capa (`avalancha.guardado`, `fuego`, `escarcha`…). Los únicos ids guardados con número son los de las guías de `vistos` (`c1_*`, `c2_*`) y logros: **se dejan tal cual** (renombrarlos obligaría a migrar a todos los jugadores por nada) y `docs/general/guardado.md` anota qué capa nueva es cada prefijo. El test de partidas comprueba que nada cambia.

## 4. Plan y estado

El orden prioriza lo que más traba escalar. El estado de cada paso, en `PROGRESO.md`.

1. Reinicios por datos (`nucleo/reinicios.ts`).
2. Guardado: migraciones en registro y lectura por capa.
3. Capas en carpetas (`git mv`, el barrel `core/index.ts` mantiene los imports).
4. Numeración 1/2/3 (identificadores, archivos, docs, comentarios).
5. Interfaz de grilla del worker.
6. Docs, CLAUDE.md corto, `NUEVA_CAPA.md`.

Fuera de este refactor (queda anotado, no se toca el balance): constantes sueltas del punto 2.6, romper los ciclos `fuego ↔ formulas` con modificadores, partir `es.ts`/`en.ts` por capa, partir `Motor.svelte`/`lienzo.ts`.
