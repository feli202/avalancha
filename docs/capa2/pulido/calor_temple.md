# Pulido · Calor de la pila, dos temperaturas y Temple

Reemplaza en parte la Temperatura de [../temperatura_motor.md](../temperatura_motor.md). Números calibrados con `balance/sim_capa2.py` (2026-11-29); viven en `config_capa2.json → pulido`.

## 1. El calor de la pila

- Cada avalancha da calor según su tamaño (cantidad de derrumbes): **Calor/s = k · (log10 del tamaño medio de avalancha)² · M_calor**, con k = 0,5 (en el simulador, tamaño medio = derrumbes por grano × (1 + c de la Cascada)). Con k más chico la T máxima arranca en 300 K y la primera vuelta dura 2 h. Las avalanchas gigantes dan además un golpe de calor al instante.
- Cascada, Mutaciones y todo lo que agranda las avalanchas de la Capa 0 pasa a importar también en el fuego (y Desborde / Metamorfosis con eso).
- **Visual:** las celdas que se derrumban seguido se ponen incandescentes (rojo → naranja → blanco según la Temperatura actual), en la misma pasada de render de la pila. Una avalancha grande deja una estela de brasas que se apaga despacio. Con "Reducir destellos", sin estela. Medir fps antes y después.

## 2. Dos temperaturas

- **Temperatura de equilibrio (T_eq):** es la fórmula de Temperatura que existe hoy (`temperatura(s)`: 300 + 700 · B_tot^0,12 · … + Compresión térmica + Calor latente; sin Esquirla de fuego, que se va; con 815 · B^0,165 las Brasas infladas por Temple y V la disparaban). Pasa a ser el **techo**: hasta dónde llega tu calor contra lo que se pierde. Sube con Brasas totales, nodos, Óptica y Temple.
- **Temperatura actual (T_act):** sube y baja entre 300 K y T_eq. El calor de la pila decide qué tan rápido se acerca a T_eq al calentar. Mientras más alta, más produce el Horno (Vidrio/s × 10^(3 · (T_act − 300) / 1000)) y más rinde todo: producción × 10^(0,5 · (T_act − 300) / 1000). El reparto del calor del Motor reparte (T_act − 300).
- **Temperatura máxima (T_máx):** el pico más alto alcanzado, permanente. Es la que suma a la Densidad (D_total = D + (T_máx − 300) / 1000, ×1,5 con Densidad ígnea), la del hito de Cristales/s (3.000 K) y la de la **Ignición (5.778 K)**. Las etapas del Motor siguen abriéndose por sistemas, no por T_máx.
- **Migración:** la Temperatura vieja de cada partida pasa a ser T_máx (nadie pierde nada); T_act arranca en 300 K.
- **La T máxima se gana mejorando, no esperando.**

## En el juego (fase 4, 2026-11-30)

Partes 1 y 2 hechas, detrás de la marca de beta. `fuego.tAct` / `tMax` / `temple` en la partida; `tEquilibrio`, `calorPila`, `calentar`, `golpeCalor` en `src/core/fuego.ts`; calienta en cada tick (también con la Arena frenada y fuera de línea). Config: `temperatura.por_brasa` 700 y `exp_brasas` 0,12 (salieron de `pulido.sobre`), `temperatura.vieja` (solo para migrar), `pulido.calor.golpe_s` = 10 (golpe de una avalancha gigante: 10 s de calor; el sim no lo modela). Magma pasó a 0,1 por kK (lee la T actual). Esquirla de fuego ya no se compra ni sube la Temperatura (sus Brasas se devuelven en la limpieza). Mientras no esté el Temple (fase 5), la actual solo sube.

Visual (`lienzo.ts`, pasada de celdas): incandescencia de 1,5 s por derrumbe con el color según `u_calor` = (T actual − 300) / (Ignición − 300); estela (constante 1,2 s) de las celdas de una avalancha "×N"; sin estela con Reducir destellos (cualquiera de los dos ajustes). Sin Fundiciones, `u_calor` = 0 y la pila es la de siempre. Medido en Edge headless con una partida beta caliente (fin de Capa 1 + 3 Fundiciones, 1.808 K): 165 fps de rAF y ~1 ms/s de GPU antes y después, 1366×768 y 390×844.

## 3. El Temple (fuego contra hielo)

- Dos modos, con un botón grande en el Motor y uno chico al lado de la pila: **Calentar** (el calor se acumula) y **Enfriar** (el calor se descarga en la Escarcha eterna, que crece mucho más rápido mientras lo recibe). Sin Escarcha eterna no hay Enfriar ni Temple.
- **Un ciclo** = subir por encima del 70 % de T_eq y bajar por debajo del 30 %. Al cerrarlo: **Temple += 0,45 · (salto / 1000)² · M_temple** (salto = pico − valle; M_temple sube con las cargas 5 y Eco del temple).
- **Qué da el Temple:** multiplica las Brasas, abre la Lupa (5) y los lados de hielo de las bifurcaciones (5, 40, 80, 150 y 250, según cómo crece el Temple) y refuerza las reliquias: el Recocido (ex Templado del Horno) y además **+3 · log10(1 + Temple)** al multiplicador de las reliquias engarzadas. Eso hace de Cauce y Cascada una tercera fuente fuerte al final; sin eso, colores y escarcha pasan el 40 % en las últimas 3 h.
- **Velocidad del ciclo, entrelazada:** calentar más rápido se compra con Vidrio (**Tiro**, en el Horno, que conserva su flujo de estratos y absorbe a Convección); enfriar más rápido con Esquirlas (**Refrigerante**, nuevo, en la pantalla de la Escarcha donde estaban Esquirla de fuego y Geoda). Deshielo de fuego da niveles de Refrigerante gratis ([hitos_autocompradores.md](hitos_autocompradores.md)). Enfriar baja hacia 300 K a 0,004/s × (1 + 0,3 por nivel de Refrigerante; el nivel L cuesta 10^round(1 + 1,5 L) Esquirlas); Tiro calienta × (1 + 0,15 por nivel) y suma la Convección (flujo × (1 + 0,25 · (T − 300) / 1000)). Enfriando, la Escarcha crece × (1 + (T − 300) / 1000).
- **Decisión:** caliente rinde más ahora; frío da Esquirlas y Temple. Ciclos cortos dan poco Temple cada uno; amplios dan mucho pero tardan.
- **Automático:** el **Termostato** (hito de Fundición) alterna solo con los umbrales que elijas.
- **Visual:** medidor del ciclo con pico y valle; la pila pasa de incandescente a escarchada al enfriar.

## En el juego (fase 5, 2026-12-01)

Parte 3 hecha, detrás de la marca de beta (rama `julian/calor-modos`).

- **Núcleo** (`src/core/fuego.ts`): `temperar` es el paso de cada tick (reemplaza a `calentar` en `tick.ts`, también con la Arena frenada y fuera de línea): calienta hacia la de equilibrio con Calor/s × Tiro, o enfría hacia 300 K a `enfriar_k` × Refrigerante; cierra ciclos con `templeCiclo` (pico − T al bajar del 30 %). `cambiarModo`, `enfriando` / `puedeEnfriar` (pide la Escarcha eterna), `termostato`, `limitarTermostato`, `refrigeranteX`, `tiroX`, `comprarRefrigerante`, `proximoUmbralTemple`. El golpe de calor de una avalancha gigante no calienta mientras enfriás.
- **Partida** (`fuego`): `enfriando`, `pico`, `valle`, `alto`, `ciclos`, `refrigerante`; `automat.termostato` = { alto, bajo }. Migración: completar() pone Calentar, sin ciclos ni Refrigerante (el primer tick acomoda pico y valle); Enfriar sin Escarcha eterna se corrige a Calentar.
- **Efectos del Temple**: Brasas × √(1 + Temple) (fase 4); Recocido (ex Templado, misma clave `templado`) × (1 + 0,5 log10(1 + Temple)) y +3 log10(1 + Temple) a las reliquias engarzadas (`templadoX`). La Lupa y los lados de hielo (umbrales 5 / 40 / 80 / 150 / 250) se muestran como "próximamente" (fases 6 y 7).
- **Escarcha eterna**: enfriando crece × (1 + (T actual − 300) / 1000) (factor `enfriando` del crecimiento). Cuesta 2 Brasas (`red_fuego.frio.precio`, salió de `pulido.sobre`).
- **Refrigerante**: en la pantalla de la Escarcha (gema de hielo, con Esquirlas), 10^round(1 + 1,5 L). **Deshielo** (nodo de fuego, ex Deshielo automático): +5 niveles gratis; ya no da los autocompradores de la Escarcha (los da el hito 3).
- **Tiro**: Calentar × (1 + 0,15 × nivel) y, con algún nivel, la Convección en el flujo (× (1 + 0,25 kK)). Capilaridad de fuego sigue siendo Convección hasta la fase 7 (Corriente térmica): con los dos, la Convección cuenta dos veces.
- **Termostato** (hito 164): interruptor en Automatización → Fuego → Temple, con los umbrales (enfría en `alto` entre 0,7 y 0,99 × T_eq; calienta debajo de `bajo` entre 0,05 y 0,3). Defaults y límites en `pulido.temperatura.termostato`.
- **Interfaz**: `src/ui/Temple.svelte`. Grande en el Motor, debajo del círculo: Calentar | Enfriar y el medidor del ciclo (300 K → equilibrio, marcas del 30 % y del 70 %, pico ▼, valle ▲, umbrales del Termostato punteados), Temple, ciclos, cuánto daría cerrar el ciclo y el próximo umbral (en el celular, sin el próximo umbral). Chico en la Arena, debajo de la Temperatura (solo con la Escarcha eterna). Ficha "Temple" en la Ayuda.
- **Visual de la pila** (`lienzo.ts`, `u_frio`): enfriando, la arena se aclara hacia el hielo con cristales sueltos que titilan (quietos con Reducir destellos), más cuanto más baja la Temperatura respecto de la de equilibrio (0,35 → 1); al calentar se deshiela en 1,5 s (al instante con Reducir movimiento o ahorro). Las brasas se apagan solas con la T actual.
- **Tests**: `tests/temple.test.ts` contra `tests/fixtures/capa2_temple.json` (`ref_capa2.py`: pasos de tick calentando y enfriando, ciclos que cierran, costos de Refrigerante, reliquias con Temple y Recocido, Escarcha al enfriar); Termostato, guardado y migración. `capa2_horno.json` regenerado (el flujo ya lleva la Convección de Tiro).
