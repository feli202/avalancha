# Capa 0 · Economía (fórmulas y balance)

Constantes: **solo** `balance/config.json`. Núcleo: `src/core/formulas.ts`, `shop.ts`, `tick.ts`, `state.ts` (único que importa el config: `config.ts`). Referencia: `balance/sim.py`. Tests: `tests/formulas.test.ts`, `tests/balance.test.ts`.

Notación: `log10` en todos los costos. `G` = granos en la pila en esta corrida. Niveles desde 0.

## Precios: potencias de 10 puras

Todo precio del juego (Capa 0 y 1) es `10^redondear(exponente)` (al entero más cercano, x,5 sube). Más allá de 1e308, mejoras de la Arena (Caudal, colores, Cascada, Mutaciones):

```
costo = 10^redondear(exp_normal(nivel) + max(0, nivel − nivel_1e308))
```

`nivel_1e308` = primer nivel cuyo `exp_normal` pasa `softcap_desde_log10` (308): desde ahí cada nivel ×10 el siguiente. En la Capa 0 no se llega (la Energía se frena en 1e308); actúa con el Infinito roto. La tienda marca esas filas con una gema de hielo con "∞". Se redondea al más cercano y no hacia arriba (hacia arriba el primer Infinito pasaba de 3 h 14 a 4 h 10).

## Producción

```
Energía/s = F × (0,035 × G × embudo) × V^D × resonancia
```

- `F` = granos/s (Caudal). `0,035 × G` = derrumbes por grano. `V` = producto de multiplicadores (colores, anillos, Cascada, Mutaciones). `D` = Densidad (ver [compresion.md](compresion.md)), solo sobre V.
- G crece F por segundo. Primera corrida con G = 39; las siguientes vacías. Granos y Caudal con tope `GRANOS_MAX` = 1e300 (`formulas.ts`).

## Caudal

```
F = 2^nivel × 3^(mutación Caudal)
costo = 10^(1 + 0,6·nivel + 0,075·nivel²)
```

## Colores

El color más raro en la pila es el más caro y el más fuerte.

| Color | Altura | % celdas | Mult./nivel | c0 | g | s | Aparece en |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ámbar | 3 | 59 % | ×1,25 | 1 | 0,35 | 0,04 | inicio (8 de Energía) |
| Coral | 2 | 22 % | ×1,5 | 4 | 0,50 | 0,08 | 1e4 |
| Jade | 0 | 14 % | ×2 | 9 | 0,70 | 0,15 | 1e9 |
| Violeta | 1 | 5 % | ×3 | 16 | 1,00 | 0,25 | 1e16 |

```
costo = 10^(c0 + g·nivel + s·nivel²/2)
mult. = (mult. por nivel)^nivel × 4^floor(nivel / 25)      (hito ×4 cada 25 niveles; ×6 con Vacancia)
```

Un color aparecido queda desbloqueado para siempre (sus niveles no sobreviven a la Compresión, salvo Sedimentación nv2).

## Anillos (Expansión)

```
anillos = G ≥ 64 ? floor(log2(G / 64)) + 1 : 0
mult. = (1,094 + 0,02 × mutación Expansión)^anillos          (base ×1,12 con Dislocación)
```

Base 1,10 → 1,094 el 2026-11-29: compensa el Segundo embudo y la Resonancia (el Infinito del jugador atento queda en 198 min).

## Segundo embudo y Resonancia (galaxy.click, 2026-11-29: mejoras que cambian cómo funciona la pila)

Una compra cada una, desde la Compresión 1; se conservan siempre (Compresión, Infinito, Defectos y Fundición). Constantes en `embudo` y `resonancia` de `config.json`.

- **Segundo embudo** (1e5): los granos caen en dos puntos y crecen dos mandalas. Cuando se tocan (G ≥ 20.000 granos) las avalanchas cruzan de uno al otro: derrumbes por grano ×1,25. Antes de tocarse, ×1.
- **Resonancia** (1e9): cada 30 s de la corrida, durante 3 s, una avalancha grande hace resonar un color comprado, por turno (Ámbar, Coral, Jade, Violeta, solo los de nivel ≥ 1): la Energía/s ×2 / ×3 / ×4 / ×6 según el color. Va fuera de la Densidad. Depende solo de `tiempoCorrida` y de los colores comprados (determinista, también fuera de línea).

Por qué tan chicos: al final de cada corrida la Energía crece despacio (los colores cuestan cuadrático), así que cualquier factor permanente acorta todas las corridas (×1,5 en los derrumbes solo: 197 → 175 min). Se compensó con la base de los anillos, no con la Densidad (0,115 ya no llega al Infinito).

## Cascada (desde la Compresión 2)

```
c = 0,04 × nivel + (nivel ≥ 1 ? 0,03 × mutación Cascada : 0)   (+ reliquias Cascada, + Impureza)
mult. = G^(0,478·c) / 10^(0,131·c)   (mínimo ×1)
costo = 10^(40 + 6·nivel), nivel máximo 10 (+5/10/15/20 con Cascada+)
```

## Mutaciones (5 compresiones y haber llegado a 1e120)

Permanentes entre compresiones; nivel máximo 5 (+ Mutación+).

| Mutación | Efecto/nivel | Costo n → n+1 |
| --- | --- | --- |
| Caudal | Caudal ×3 | 10^(120 + 18n) |
| Colores | V ×10 | 10^(130 + 22n) |
| Expansión | +0,02 al mult. de cada anillo | 10^(125 + 20n) |
| Cascada | +0,03 a c (si Cascada ≥ 1) | 10^(140 + 28n) |

## Autocompradores

| Compresión | Desbloquea |
| --- | --- |
| 2 | Caudal |
| 3 | Ámbar y Coral |
| 4 | Jade y Violeta |
| 6 | Compresión automática |

Viven dentro de `tick` (con reloj en el estado). Configuración y Cascada/Mutaciones automáticas: [../capa1/automatizacion.md](../capa1/automatizacion.md).

## Puñado

Clic/toque sobre la pila o barra espaciadora: 5 granos (suman a G), máximo 8 por segundo (`punado` en config). Sin efecto en el balance pasado el minuto 2.

## Duración objetivo (medida con `python balance/sim.py`)

| Jugador | Primer Infinito | Compresiones |
| --- | --- | --- |
| Muy activo (5 s) | 3 h 11 min | 17 |
| **Atento (15 s), referencia** | **3 h 18 min** | 17 |
| Cada minuto | 3 h 48 min | 17 |
| Casi idle (5 min) | 6 h 07 min | 17 |

Línea de tiempo (`--timeline`): 0:15 Caudal y Ámbar · 1:25 Coral · 3:00 barra de Compresión · 4:20 Jade · 5:35 Compresión 1 (aparecen Segundo embudo y Resonancia) · 8:05 Segundo embudo · 10:05 Resonancia · 10:45 los mandalas se tocan · 14:05 Violeta · 21 C2 (Cascada, auto Caudal) · 34 C3 · 47 C4 · 70 C6 (Compresión automática) · 110 C10 y 1e120 → Mutaciones · 196 C17 · 198 **Infinito**. Primera corrida de 5,5 min; después corridas de 13–16 min bajando a ~10; ninguna > 16 min.

**Arranque (galaxy.click, 2026-11-29: "el arranque es lento")**: la primera Compresión bajó de 1e17 a 1e10 (16:05 → 5:20) y la barra aparece en 1e7 (antes 1e12). Las corridas 2 a 18 no cambian (misma Densidad y mismos umbrales; los colores desbloqueados no adelantan nada porque su primer nivel cuesta lo mismo que su desbloqueo): el Infinito llega 11 min antes solo por la primera corrida. `python balance/sim.py --arranque [min]` muestra cada compra, desbloqueo y logro visible de los primeros minutos y el hueco más largo sin nada nuevo (con el Segundo embudo y la Resonancia, en los primeros 20 min nunca más de 2,6 min).

## Test de balance (`tests/balance.test.ts`, núcleo real, jugador de 15 s)

| Medida | Rango |
| --- | --- |
| Primera Compresión | 4–7 min |
| Compresiones totales | 17 |
| Primera Mutación | 110–130 min |
| Infinito | 185–215 min |
| Ninguna corrida | > 17 min |

Decisiones del núcleo: estado inmutable (cada acción devuelve un estado nuevo, o el mismo si no se puede); `Decimal` para Energía/producción/costos/V, `number` para G y niveles; Euler explícito como `sim.py`; ítems con id de texto (`caudal`, `color0..3`, `cascada`, `mut_*`).
