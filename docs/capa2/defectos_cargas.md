> Reemplazado en parte por docs/capa2/pulido/defectos_giro.md.

### Defectos con 5 cargas

- Los 8 Defectos ganan las cargas 2 a 5. La carga 1 es la de la Capa 1 (se conserva hecha). Fallas abre las cargas 2–5 de los Defectos 1–4; Fallas profundas, las de los 5–8. Con Fallas, además, la carga 1 de los 8 Defectos queda hecha para siempre: la de los 1–4 al encenderla, la de los 5–8 apenas se abren (sus requisitos de la Red, estratos y Cristales totales).

- Cada carga es más dura: la regla del Defecto se aplica con más fuerza y la meta sube: meta_n = meta_1 + k·(n−1) en log10 de Energía.
  - Regla de la carga n: Vacancia, los n colores más caros no multiplican (Violeta, Jade, Coral, Ámbar); Dislocación, Presión ×0,5^n; Macla, Densidad ×0,85^n; Impureza, colores ×0,5^n; Fatiga, ×10^(−n·t/600). Frontera (Densidad = 1), Inclusión y Vidrio son reglas de sí o no: la carga sube solo la meta.
  - k (log10): Vacancia 181.000, Dislocación 152.000, Macla 143.000, Impureza 309.000, Fatiga 292.000, Frontera 14.000, Inclusión 104.000, Vidrio 181.000. Calibrados midiendo hasta dónde llega cada Defecto con la regla de la carga 5 cerca de las 9:30 (Frontera ignora la Temperatura, por eso su k es mucho menor).

- Cada carga da más: la recompensa de la Capa 1 se eleva a 1 + 0,375·(n−1) (carga 5: ^2,5; las que suman, como la Cascada de Impureza o la Densidad de Frontera, ×2,5). Cada carga completa da una sola vez 2, 3, 7 y 14 Brasas (cargas 2 a 5) y M_B ×1,002 permanente.

- Muy difíciles: la carga 5 de cada Defecto tiene que costar intentos y una buena configuración del reparto del calor. Las cargas completas se conservan siempre (no se resetean con la Fundición); con alguna hecha, el Defecto cuenta como completo desde el inicio de cada vuelta. La carga 1 sí se rehace en cada vuelta, salvo con Fallas (ver arriba).
- Bot del simulador: hasta 2 intentos por vuelta, en el tope antes de fundir, la carga más baja primero; abandona como en la Capa 1 pero a los 2 min (ventana de 1 min, meta a más de 5 min, tope 10 min) y reintenta cuando la Temperatura subió ×1,05. En el simulador las cargas 2 empiezan a las ~4:30, las 5 de los Defectos 1–4 llegan entre 9:30 y 9:56 y las de los 5–8 entre 9:42 y 9:56 (justo antes de la Ignición).

#### En el juego (fase 8, 2026-11-26, solo en la beta)

- `fuego.cargas` (guardado; sin el campo arranca en 0): la carga más alta hecha de cada Defecto, en el orden de `DEFECTOS` (0 o 2–5). La carga 1 sigue siendo `defectos.completos` de la vuelta; `fundir` pone en `completos` los Defectos con carga 2+.
- Se entra desde la misma ficha: con el Defecto superado y su nodo de Fallas, "Entrar" va a la carga siguiente (`cargaActual`); para las cargas 2–5 no se vuelven a pedir los requisitos de la Red de la carga 1. Abandonar una carga no deja la sugerencia de Cristales (es de la carga 1).
- Reglas (`core/defectos.ts`): Vacancia, sin efecto los colores con índice > 3 − n; Dislocación, Presión ×0,5^n; Macla, Densidad ×0,85^n; Impureza, colores ×0,5^n; Fatiga, n·t/600. Meta: `metaLog10(id, n)`.
- Recompensa (`recExp`): elevada a 1 + 0,375 (n − 1), o multiplicada por eso en las que suman, con n la carga más alta hecha. Las Brasas de la carga se dan al ganarla (`brasas_por_carga[n]`, a Brasas y a Brasas totales). M_B = (1 + Crisol) × 1,002^c × (1 + 0,05 c con Facetas de fuego), con c = cargas 2–5 completas (`multBrasas`).
- Pantalla: 5 rombos por Defecto (hecha: lleno; disponible: con borde; bloqueada: apagado). La ficha muestra "Carga n de 5" con la regla, la meta y la recompensa de la siguiente y lo que da una sola vez. Aviso "carga n superada · +b Brasas".
- Simulador (`--rapido`, 15 s): Fallas 3:22, Fallas profundas 8:05. Cargas 2–5 (h:mm): Vacancia 5:32 7:30 9:01 9:33 · Dislocación 3:34 6:30 8:52 9:37 · Macla 5:32 7:11 9:01 9:47 · Impureza 6:21 9:08 9:51 9:56 · Fatiga 8:11 8:28 9:17 9:42 · Frontera 8:11 8:34 9:17 9:48 · Inclusión 8:18 8:35 9:26 9:49 · Vidrio 8:19 8:41 9:32 9:56.

#### Carga 1 permanente con Fallas (2026-11-30, beta)

- `fuego.cargas[k] = 1` marca la carga 1 hecha para siempre (antes era 0 o 2–5). `cargas1` (`core/defectos.ts`), en cada tick y al cargar: con el fuego de Fallas, pone 1 en los Defectos 1–4 y en los 5–8 abiertos (`abierto`: los requisitos de `falta` sin el orden) o ya completos, y los suma a `defectos.completos`; no toca el Defecto en curso (lo toma al salir). `fundir` deja completos los de carga ≥ 1. Ganarlos así no da los Cristales ni la reliquia del Infinito. Sin beta no hay fuego y nada cambia.
- Migración: las partidas con Fallas reciben la carga 1 al cargar con la misma regla (1–4 todos; 5–8 abiertos o completos).
- Simulador: Ignición 9:46 → 10:01, 19/20 (ahora queda fuera "Cargas 5"; entra "Vueltas de 3–5 min"), Presión 38,5 %. El bot ya no gana la carga 1 (ni su Infinito y reliquia) en cada vuelta.
