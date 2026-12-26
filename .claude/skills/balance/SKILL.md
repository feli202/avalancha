---
name: balance
description: Correr y cambiar el balance de Avalancha (simuladores sim_capa1.py y sim_capa2.py, probe.py, tests de balance). Usar cuando un cambio toca números de balance, metas de Defectos, costos, efectos de nodos, o cuando hay que verificar que el balance no se movió.
---

# Balance

En esta máquina es `python`, no `python3`. Constantes solo en `balance/config_capa1.json` (Capa 1), `balance/config_capa2.json` (Capa 2), `balance/config_capa3.json` (Capa 3) y `balance/config_capa4.json` (Capa 4).

**Orden obligatorio si un cambio toca el balance**: simulador → doc del sistema en `docs/` (y la tabla de `docs/capa2/bucle_y_balance.md` o `docs/capa1/economia.md`) → config y código → tests. Nunca al revés. Todo efecto que escale con Cristales va primero al simulador.

## Verificar

| Qué | Comando | Debe dar |
|---|---|---|
| Capa 1 | `python balance/sim_capa1.py` (`--timeline` para la línea de tiempo) | Atento 3 h 12 min, 17 compresiones (tabla de `docs/capa1/economia.md`) |
| Capa 1 en el núcleo | `npx vitest run tests/balance.test.ts --reporter=verbose` | rangos del test (entra en `npm test`) |
| Capa 2 | `python balance/sim_capa2.py --robustez` (tarda minutos: correr en segundo plano) | tabla de `docs/capa2/bucle_y_balance.md` ±0,1 h (fin 1.1 7,37 h, fin de la capa 14,16 h, hueco < 40 min) |
| Capa 2, solo 15 s | `python balance/sim_capa2.py` | columna de 15 s |
| Primeros Infinitos | `python balance/sim_capa2.py --primeros 12` | qué compra el bot en cada Infinito |
| Capa 2 en el núcleo | `npm run test:capa2` (~45 s, no entra en `npm test`) | 20/20, ±10 % |
| Capa 3 | `python balance/sim_capa3.py` (`--rapido` solo 15 s; ajustar con `python balance/tune_capa3.py '{...}'`) | tabla de `docs/capa3/ritmo_balance.md` (20/20, ±30 min) |
| Capa 4 | `python balance/sim_capa4.py` (~5 min: correr en segundo plano; `--rapido` solo el bot normal; probar con `--over '{...}'` o `--cfg otro.json`) | tabla de `docs/capa4/ritmo.md` (20/20, bots ok, sale con 0) |
| Capa 4 en el núcleo | `npm run test:capa4` (~60 min, en segundo plano y sin otras cosas pesadas a la vez; un bot solo: `node tests/correr4.mjs normal 22`, ~17 min) | columna Juego de `docs/capa4/ritmo.md` (28/29: dos huecos de 44 min al principio) |

**Los logros dan recompensas** (`recompensas` en cada config; `balance/recompensas.py` las lee): los simuladores y los bots de los tests los ganan cuando se cumplen y pagan los precios ya rebajados. Si cambiás una, corré los tres simuladores.

## Metas de Defectos

`python balance/probe.py '{"vacancia": 2.18, "dislocacion": 3.53}'` (Defecto → hora del jugador) mide hasta dónde llega el jugador en un Defecto a una hora dada; la meta es lo que alcanza a los 30 min (rango 20–40). Usarlo si cambia una meta o lo que la afecta. Después regenerar fixtures si corresponde.

## Fixtures de referencia (regenerar si cambia la fórmula)

`balance/ref_cristales.py`, `ref_defectos.py`, `ref_estratos.py`, `ref_escarcha.py` escriben los fixtures que comparan `tests/cristales|defectos|estratos|escarcha.test.ts` contra el núcleo.

Al terminar: anotar en `PROGRESO.md` qué se cambió y los tiempos nuevos.
