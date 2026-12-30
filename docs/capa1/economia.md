# Capa 1 · Economía (fórmulas y balance)

Constantes: **solo** `balance/config_capa1.json`. Núcleo: `src/core/formulas.ts`, `shop.ts`, `tick.ts`, `state.ts` (único que importa el config: `config.ts`). Referencia: `balance/sim_capa1.py`. Tests: `tests/formulas.test.ts`, `tests/balance.test.ts`.

Notación: `log10` en todos los costos. `G` = granos en la pila en esta corrida. Niveles desde 0.

## Precios: potencias de 10 puras

Todo precio del juego (Capa 1 y 1) es `10^redondear(exponente)` (al entero más cercano, x,5 sube). Más allá de 1e308, mejoras de la Arena (Caudal, colores, Cascada, Mutaciones):

```
costo = 10^redondear(exp_normal(nivel) + max(0, nivel − nivel_1e308))
```

`nivel_1e308` = primer nivel cuyo `exp_normal` pasa `softcap_desde_log10` (308): desde ahí cada nivel ×10 el siguiente. En la Capa 1 no se llega (la Energía se frena en 1e308); actúa con el Infinito roto. La tienda marca esas filas con una gema de hielo con "∞". Se redondea al más cercano y no hacia arriba (hacia arriba el primer Infinito pasaba de 3 h 14 a 4 h 10).

## Producción

```
Energía/s = F × (0,035 × G) × V^D
```

- `F` = granos/s (Caudal). `0,035 × G` = derrumbes por grano. `V` = producto de multiplicadores (colores, anillos, Cascada, Mutaciones). `D` = Densidad (ver [compresion.md](compresion.md)), solo sobre V.
- G crece F por segundo. Toda corrida arranca vacía (G = 0), también la primera. Granos y Caudal con tope `GRANOS_MAX` = 1e300 (`formulas.ts`).

## Caudal

```
F = 2^nivel × 3^(mutación Caudal)
costo = 10^(1 + 0,6·nivel + 0,09·nivel²)
```

## Colores

El color más raro en la pila es el más caro y el más fuerte.

| Color | Altura | % celdas | Mult./nivel | c0 | g | s | Aparece en |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ámbar | 3 | 59 % | ×1,25 | 1 | 0,35 | 0,04 | inicio (8 de Energía) |
| Coral | 2 | 22 % | ×1,5 | 4 | 0,50 | 0,08 | 1e4 |
| Jade | 0 | 14 % | ×2 | 9 | 0,70 | 0,15 | 1e9 |
| Violeta | 1 | 5 % | ×3 | 18 | 1,00 | 0,25 | 1e18 |

```
costo = 10^(c0 + g·nivel + s·nivel²/2)
mult. = (mult. por nivel)^nivel × 4^floor(nivel / 25)      (hito ×4 cada 25 niveles; ×6 con Vacancia)
```

Un color aparecido queda desbloqueado para siempre (sus niveles no sobreviven a la Compresión, salvo Sedimentación nv2).

## Anillos (Expansión)

```
anillos = G ≥ 64 ? floor(log2(G / 64)) + 1 : 0
mult. = (1,10 + 0,02 × mutación Expansión)^anillos           (base ×1,12 con Dislocación)
```

## Cascada (desde la Compresión 1)

Es el primer sistema nuevo. Al abrirse, su primer nivel cuesta lo que pidió esa Compresión (1e9), así ya se puede comprar; el 10.º cuesta 1e95 (antes de los logros). Hasta el 2026-12-30 se abría en la 2.ª y el primer nivel, a 1e45, recién se alcanzaba dos Compresiones después (Reddit). `tests/formulas.test.ts` fija la regla.

```
c = 0,04 × nivel + (nivel ≥ 1 ? 0,03 × mutación Cascada : 0)   (+ reliquias Cascada, + Impureza)
mult. = G^(0,478·c) / 10^(0,131·c)   (mínimo ×1)
costo = 10^(9 + 9,5·nivel), nivel máximo 10 (+5/10/15/20 con Cascada+)
```

## Mutaciones (5 compresiones y haber llegado a 1e120)

Permanentes entre compresiones; nivel máximo 5 (+ Mutación+).

| Mutación | Efecto/nivel | Costo n → n+1 |
| --- | --- | --- |
| Caudal | Caudal ×3 | 10^(123 + 18n) |
| Colores | V ×10 | 10^(133 + 22n) |
| Expansión | +0,02 al mult. de cada anillo | 10^(128 + 20n) |
| Cascada | +0,03 a c (si Cascada ≥ 1) | 10^(143 + 28n) |

## Autocompradores

| Compresión | Desbloquea |
| --- | --- |
| 2 | Caudal |
| 3 | Ámbar y Coral |
| 4 | Jade y Violeta |
| 6 | Compresión automática |

Viven dentro de `tick` (con reloj en el estado). Configuración y Cascada/Mutaciones automáticas: [../capa2/automatizacion.md](../capa2/automatizacion.md).

## Puñado

Clic/toque sobre la pila o barra espaciadora: 5 granos (suman a G), máximo 8 por segundo (`punado` en config). Sin efecto en el balance pasado el minuto 2. El logro Primer derrumbe suma 5 granos por toque y el Alud deja mantener apretado.

## Duración objetivo (medida con `python balance/sim_capa1.py`)

| Jugador | Primer Infinito | Compresiones |
| --- | --- | --- |
| Muy activo (5 s) | 3 h 07 min | 17 |
| **Atento (15 s), referencia** | **3 h 12 min** | 17 |
| Cada minuto | 3 h 40 min | 17 |
| Casi idle (5 min) | 6 h 05 min | 17 |

Línea de tiempo (`--timeline`): 0:20 Caudal y Ámbar · 1:25 Coral · 4:30 Jade · 5:05 Compresión 1 · 17 Violeta · 21 C2 (Cascada, auto Caudal) · 35 C3 · 52 C4 · 73 C6 (Compresión automática) · 116 C10, y enseguida 1e120 → Mutaciones · 192 C17 e **Infinito**. Primera corrida de 5 min; después corridas de 14–16 min bajando a ~8; ninguna > 17 min.

**Los logros dan recompensas** (`config_capa1.json → recompensas`, tabla en [interfaz.md](interfaz.md)): el simulador los gana cuando se cumplen (`P.logros()`), todos menos Compresión sin Ámbar, que es a propósito. Para que el ritmo no se mueva subieron el Caudal, Violeta, la Cascada, las Mutaciones y los umbrales de Compresión.

**Arranque (galaxy.click, 2026-11-29: "el arranque es lento")**: la primera Compresión bajó de 1e17 a 1e10 (16:05 → 5:20; hoy 1e9) y la barra aparece en 1e7 (antes 1e12). Las corridas 2 a 18 no cambian (misma Densidad y mismos umbrales; los colores desbloqueados no adelantan nada porque su primer nivel cuesta lo mismo que su desbloqueo): el Infinito llega 11 min antes solo por la primera corrida. `python balance/sim_capa1.py --arranque [min]` muestra cada compra, desbloqueo y logro visible de los primeros minutos y el hueco más largo sin nada nuevo. Entre la Compresión 1 y Violeta la economía deja huecos de 5 min; los llenan herramientas que ya existían y ahora aparecen escalonadas (`revelado.minutos`, 2026-12-27, sin efecto en el balance): hasta Violeta (16:58) el hueco más largo es de 1,6 min (antes 5,7). El Segundo embudo y la Resonancia, que llenaban ese hueco, se probaron (build de de0ebe8) y se sacaron el 2026-11-29: no convencieron. La migración borra sus campos de las partidas guardadas.

## Test de balance (`tests/balance.test.ts`, núcleo real, jugador de 15 s)

| Medida | Rango |
| --- | --- |
| Primera Compresión | 4–7 min |
| Compresiones totales | 17 |
| Primera Mutación | 110–130 min |
| Infinito | 185–215 min |
| Ninguna corrida | > 17 min |

Decisiones del núcleo: estado inmutable (cada acción devuelve un estado nuevo, o el mismo si no se puede); `Decimal` para Energía/producción/costos/V, `number` para G y niveles; Euler explícito como `sim_capa1.py`; ítems con id de texto (`caudal`, `color0..3`, `cascada`, `mut_*`).
