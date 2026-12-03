> Reemplazado en parte por docs/capa2/pulido/limpieza.md y docs/capa2/pulido/calor_temple.md.

### Escarcha eterna (Frío con fuego)

- La Escarcha deja de romperse. La de la vuelta en que se compra queda eterna (logX, Esquirlas y mejoras) y el espesor sigue creciendo, también durante la Capa 0 de cada vuelta. Da Esquirlas por segundo: Esquirlas/s = 8 × (logX / 103,7)² × 2^Geoda (M = 8 desde que la Geoda se paga con Brasas, 2026-11-27) × (1 + 0,5 × calor del sector Escarcha). Con 10^(logX/40) (el punto de partida) la partida real de fin de Capa 1 (logX 10.195) daba 10^255 por segundo y el bucle Esquirlas → mejoras → logX se disparaba.
- Pasado el Punto de ruptura P (el de la Capa 1: 40 × 1,55^Umbral × Frío × Inclusión) crece g × (P / logX)^5,33.

- Las mejoras se transforman (mismo lugar en el panel, nombre nuevo, compras repetibles):

| Antes | Con fuego | Efecto |
|---|---|---|
| Crecimiento | Cristalización continua | Más velocidad de crecimiento, sin tope |
| Brillo | Fulgor | El aporte de la Escarcha a la producción crece más fuerte |
| Umbral | Templanza | Sube el Punto de ruptura, donde la Escarcha eterna empieza a crecer más lento (la 1.0 ya no tiene Aguante ni penalidad) |

- Todo lo comprado con fuego es permanente. Cuestan lo de la Capa 1 con el paso ×3,86 (Cristalización continua 10^(1,54 L), Fulgor 10^(3,86 L), Templanza 10^(1,93 L) Esquirlas). Los autocompradores de estas mejoras llegan con Deshielo automático.

- Las Esquirlas sirven para las mejoras de la Escarcha y el Refrigerante (y la Lente de hielo). El Pulido de reliquias se fue en la beta ([pulido/limpieza.md](pulido/limpieza.md)).

### Relicario de fuego (Engarces con fuego)

- Inventario doble (el tamaño fijo de la Capa 1 × 2: 42 × 2 = 84 desde 2026-11-28; antes 24 × 2). Templado (Horno) y el sector Relicario multiplican el efecto de las engarzadas.
- Desde 2026-12-03 (pedido de Feli: era casi lo mismo que Engarces nv4): las engarzadas rinden **× `reliquias_x` = 1,5** y llega **una reliquia de cada tipo cada `cada_s` = 5 s** de la vuelta, ya fusionadas (los dígitos en base 3: fuera de línea no crea miles de piezas) y engarzadas. Se pensó ×2: en `sim_capa2.py` la Ignición bajaba a 9:25 (fuera de 10–12 h) y el Cauce pesaba 56 % al final; con ×1,5 quedan 24/25 hitos (como antes), Ignición 9:45 y el Cauce 52 % al final (fuera del 40 %, como ya estaba la Presión en la vuelta 2).
- Con Engarces nv4 (una de cada tipo) se engarza la **mejor de cada tipo** y, si sobra un espacio (Engaste de lava), la mejor que quede (`equiparMejores`); antes podían quedar dos Cauce. Las partidas así se arreglan al cargar (`ordenarResumen`).

- Todo automático: en cada Infinito se elige sola una reliquia de cada tipo (Cauce, Cascada, Mutaciones), se fusionan solas las de 3 iguales y se engarzan solas las mejores. El jugador puede mirar, pero no hay que tocar nada.

- El pop-up de reliquias deja de aparecer en el Infinito manual (queda un aviso chico y opcional).

- Engaste de lava (Engarces II con fuego): un espacio más, y las reliquias engarzadas cuentan como un nivel más. También automático.

### Cómo quedó (fase 7, beta)

- **Escarcha eterna** (`src/core/escarcha.ts`): `escarchaEterna` (Frío de fuego). Sin tope: `crecerEscarcha` suma g × dt y `esquirlasPorSegundo` × dt (Esquirlas como número con decimales; al cargar se redondean para abajo). El freno pasado P es el factor `templanza` de `factoresCrecimiento` y Hielo y fuego el factor `hieloYFuego` (×(1 + 0,5 × (T − 300)/1000)). `puedeRomperEscarcha` es falso y el interruptor de Romper desaparece. Costos con `costoMejoraEscarchaLog10(k, L, eterna)` (paso × `escarcha_eterna.paso_x`). `fundir` conserva la Escarcha entera. Crece también con la Arena frenada en 1e308 y fuera de línea (mismo tick, al 10 %). Geoda (fase 9, [escalado_ignicion.md](escalado_ignicion.md)): `geodaX`.
- **Deshielo automático**: interruptor `escarcha_mejoras` (en `AUTOS`; una partida de antes lo recibe prendido). `mejorarEscarchaSola` compra las tres, la más barata primero, en cada tick (también con la Arena frenada, esperando la Fundición).
- **Relicario de fuego** (`src/core/relicario.ts`): `relicarioFuego`; `casilleros` × `engarces.casilleros_x`; cada Infinito `reliquiasDeFuego` (una de cada tipo, sin pendiente, así no sale el pop-up) y cada `cada_s` segundos `reliquiasPorTiempo` (en `tick`, con el reloj de la vuelta) y `ordenarDeFuego`: elige la pendiente con la regla, junta la espera con el inventario, fusiona todo, engarza las mejores (`equiparMejores`: una engarzada solo sale por otra de nivel mayor) y deja esperando las de menor nivel si no entran. Es la migración: al encenderlo desde la Red (`encenderFuego`) y al cargar una partida beta que ya lo tenga. El aviso juntado de reliquias del Infinito (también a mano) dice las tres; se apaga en Ajustes.
- **Engaste de lava**: `espacios` + `engarces2.espacios` y `efectoTipo` cuenta `engarces2.niveles` más; al encenderlo se ordena en el acto.
- Efecto de las engarzadas: `efectoTipo` = Templado × sector Relicario × Σ efecto(nivel + Engaste), igual que `mods` de `sim_capa2.py`. El Relicario muestra ese total.
- Interfaz: la Escarcha cambia en el mismo lugar (Cristalización continua, Fulgor, Templanza, con sus tooltips; en lugar de la barra y Romper, las Esquirlas/s y si pasó la Templanza; una fila más de factores para Hielo y fuego). Automatización: "Mejoras de la Escarcha" en lugar de "Romper la Escarcha" y la regla de reliquias reemplazada por una nota. Relicario: desde la primera Fundición es la pantalla resumen de [pulido/limpieza.md](pulido/limpieza.md) (con o sin Relicario de fuego).
- Tests: `tests/escarcha_reliquias.test.ts` contra `tests/fixtures/capa2_escarcha.json` (escrito por `balance/ref_capa2.py`): g, P, m, Esquirlas/s, costos, espacios y reliquias; elección automática, migración sin perder poder, inventario lleno sin trabarse, guardado.
- Balance: con fuego las mejoras encarecen mucho. En el simulador la Escarcha eterna arranca con las mejoras de esa vuelta (0/0/0 a las 3:52) y termina en 6/3/4; una vuelta que ya tenga niveles altos al encenderla queda con precios de 1e14 o más contra ~1e4 Esquirlas/s.

### Fase 11 (auditoría)

- La ayuda de las Esquirlas/s muestra la cuenta entera, con Geoda: `M` × (logX / `esq_d`)^`esq_exp` × Geoda × Motor (antes faltaba Geoda y no daba el número). El freno de la Templanza (`softcap_exp`) y el ×2 de Geoda sale de config, no del texto.
- La ficha de la Escarcha eterna no es región viva (`aria-live` apagado): cambia en cada cuadro y un lector de pantalla la leía sin parar. Lo mismo la ficha del Horno (Estratos).
