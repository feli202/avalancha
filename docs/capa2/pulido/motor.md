# Pulido · El Motor: la página de la capa

Reemplaza en parte el Motor de [../temperatura_motor.md](../temperatura_motor.md). Hoy el Motor es el círculo (escena WebGL2 de fuego, placas y vibración) con el anillo del reparto y la columna de repartos. Pasa a ser **el corazón de la Capa 2**: donde se ve y se maneja todo el ciclo.

- **PC:** el iris en el centro y las secciones alrededor. **Celular (390×844, 360×640):** el iris arriba y las secciones como tarjetas deslizables, sin scroll de página.
- Cada sección aparece cuando su sistema existe; las etapas del iris siguen abriéndose como hoy (Horno, Escarcha eterna, Relicario de fuego).
- Se conserva lo hecho: escena WebGL (`motorFuego.ts`), colores de `COLOR_SECTOR`, arrastre de manijas, fichas de los sectores cerrados, render a demanda, "Reducir destellos" y modo ahorro.

| Sección | Qué muestra y qué se hace |
|---|---|
| Corazón (el iris) | La escena WebGL actual; T actual y máxima; el fuego sube y baja con el ciclo (hoy sube con la Temperatura); botón grande **Calentar / Enfriar**; medidor del ciclo con pico y valle |
| Reparto del calor | El anillo de sectores actual, los 3 repartos guardados y la Lupa encima del sector elegido |
| Temple | Temple total, qué te está dando, el próximo umbral de bifurcación y el Termostato cuando lo tengas |
| Bifurcaciones | Las 5, con el lado elegido (llama o cristal) y cambio rápido |
| Hitos | La escalera de hitos de Fundición ([hitos_autocompradores.md](hitos_autocompradores.md)) |
| Flujo | El mapa de las monedas hecho pantalla: de dónde viene y a dónde va cada una, con sus números por segundo (los mismos del núcleo, con test de que coinciden) |
| Camino a la Ignición | Barra de la T máxima hasta 5.778 K, con los hitos de la capa marcados |
| Qué te frena | Avisos cortos según tu estado ("el Horno está frío", "la Escarcha no recibe calor", "la próxima Fundición da ×3"). Reglas simples en config, máximo 2 a la vez |

Tiene que sentirse como la sala de máquinas de un horno, no como un panel de control web.

## En el juego (2026-12-01)

Hecho detrás de la marca de beta (rama `julian/motor-pagina` = `calor-modos` + esto). Sin cambio de guardado ni de balance.

- **PC** (`Motor.svelte`, `grid-template-areas`): arriba la Temperatura (actual, máx y Densidad), el Camino a la Ignición y Vidrio/Brasas; a la izquierda Qué te frena, Flujo y Temple; en el centro el iris y el Corazón (Calentar / Enfriar y el medidor, `Temple.svelte`); a la derecha Reparto e Hitos en pestañas.
- **Celular** (vertical): Temperatura y monedas, el iris, el Corazón y debajo las secciones como tarjetas de hierro (`.rail`, scroll-snap horizontal) con puntos para saltar; el punto de Qué te frena se enciende si hay avisos. Sin scroll de página en 390×844 y 360×640; cada tarjeta scrollea adentro.
- **Secciones solo si su sistema existe:** Temple con la Escarcha eterna (Enfriar); en Flujo, Vidrio con El Horno, Esquirlas con la Escarcha eterna, Temple con Enfriar, el hito de Cristales/s desde 3.000 K. Bifurcaciones (fase 7): pestaña de la columna derecha (tarjeta en el celular) desde que alguno de los 5 nodos tiene fuego.
- **Flujo** (`src/core/motorPagina.ts → flujo`, `MotorFlujo.svelte`): cada moneda con lo que entra y sale. Ritmos por segundo del núcleo: calor de la pila (derivada de `calentar`), descarga a la Escarcha al enfriar (derivada de `temperar`), `vidrioPorSegundo`, `esquirlasPorSegundo`, `cristalesPorSegundo`; por vez: Brasas al fundir, Temple al cerrar el ciclo, Cristales por Infinito. `tests/motor_pagina.test.ts` compara cada ritmo con lo que mueve un paso del `tick`. Pegada al equilibrio (T ≥ 0,99 × T_eq, calentando) la fila de la pila dice «en equilibrio (T_eq)» en vez de un ritmo que redondea a 0 (`tests/flujo_equilibrio.test.ts`). En la PC las pestañas Reparto/Hitos/Bifurcaciones van con `z-index` sobre la tarjeta que comparte su área (la tapaba y Hitos no abría). Caños: encendidos si algo corre; un brillo baja despacio solo sin Reducir destellos ni ahorro.
- **Qué te frena** (`frenos`, `MotorFrenos.svelte`): reglas en `config_capa2.json → pulido.frenos` (orden = prioridad, `max` 2): `fundir_da` (×3 Brasas totales o más), `cerrar_ciclo` (≥ 0,95 × equilibrio calentando a mano), `recalentar` (enfriando con el ciclo cerrado), `horno_frio` (< 0,3 × equilibrio con el Horno encendido), `escarcha_sin_calor`, `nodo_fuego`, `refrigerante`. Con el Termostato prendido no pide calentar ni enfriar. Lámparas fijas, sin parpadeo.
- **Temple** (`MotorTemple.svelte`): Temple y ciclos, banda con los colores de revenido del acero y los 5 umbrales, Brasas al fundir ×√(1 + Temple), reliquias ×`templadoX`, próximo umbral, interruptor del Termostato (sus umbrales siguen en Automatización). El Corazón ya no repite Temple ni el próximo umbral.
- **Camino a la Ignición** (`MotorCamino.svelte`): tubo de 300 K a 5.778 K con la máxima, la actual y la de equilibrio; marcas en Al rojo vivo (1.000 K), Cristales/s (3.000 K), Al rojo blanco (4.000 K) e Ignición. Reemplaza al termómetro de antes.
- Títulos de sección: chapa remachada a una viga (`.placa-hierro`). Render a demanda y Reducir destellos como antes (la escena WebGL no cambió).
