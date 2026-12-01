# Pulido · Hitos de Fundición y autocompradores de la Capa 1

Reemplaza en parte la Fundición automática de [../escalado_ignicion.md](../escalado_ignicion.md) y Deshielo automático de [../red_fuego.md](../red_fuego.md).

## Dónde se ven

En la beta no hay pantalla de la Fundición (Fundir es una fila de la Arena). Los hitos van en una **sección "Hitos" del Motor** ([motor.md](motor.md)): escalera visual con barra de progreso, el próximo destacado y los ganados encendidos. Debajo de la fila de Fundir de la Arena, una barrita con el próximo hito. En Automatización solo quedan las filas para prender, apagar y configurar los autocompradores ya ganados.

Se ganan por cantidad de Fundiciones y no se pierden nunca. Partidas que ya tienen Fundiciones reciben los hitos al cargar.

## Hecho (2026-11-30, rama `julian/hitos-fundicion`)

- Núcleo: `src/core/hitos.ts` (`tieneHito` sale de `fuego.fundiciones`: no se guarda nada; las partidas con Fundiciones los tienen al cargar). Cantidades en `pulido.hitos` de `config_capa2.json` (se fue `fundicion.auto_estratos_fundiciones`).
- Hitos 1–5 y 16 funcionan (tabla de abajo). Hito 5 en `fundir` y al empezar cada Infinito (`arranqueHitos`, como `Arena.__init__` del simulador). Hito 16 en `fundir` (Cristales y Cristales totales = 1e50).
- Fundición automática: el hito se **suma** a Memoria eterna, no la reemplaza. Mejoras de la Escarcha: desde la fase 5 solo el hito 3 (Deshielo pasó a "Enfriar descarga más rápido").
- Interfaz: pestaña **Hitos** en la columna derecha del Motor (al lado del Reparto, solo beta), `src/ui/HitosFundicion.svelte`. La Lupa sola (321) está hecha desde la fase 6 ([optica.md](optica.md)) y las bifurcaciones solas (370) desde la fase 7 ([bifurcaciones.md](bifurcaciones.md)).
- **Termostato** (hito 164) y **Deshielo** nuevo: hechos en la fase 5 (2026-12-01, [calor_temple.md](calor_temple.md)). Deshielo de fuego da 5 niveles de Refrigerante gratis y ya no da los autocompradores de la Escarcha (solo el hito 3). Falta la barrita del próximo hito debajo de Fundir en la Arena.
- Tests: `tests/hitos_fundicion.test.ts` (uno por hito, guardado y una vuelta entera solo con los automáticos).

## La escalera

Cantidades **calibradas con el simulador** (2026-11-29). La Fundición automática se adelantó al 4.º hito: desde ahí (hitos 4–5) las vueltas de antes de la Fusión duran ~40 s y, si no, habría ~300 Fundiciones a mano. Por eso los hitos siguientes piden cientos de Fundiciones (llegan solos, con la Fundición automática).

| Fundiciones | Qué se gana | Qué ya existe | Hora en el simulador |
|---|---|---|---|
| 1 | Autocomprador de la Red (sube los nodos hasta nv4 en buen orden); Infinito automático desde el inicio de la vuelta | Memoria eterna ya da Memoria al máximo (confirmar si cubre el Infinito automático); los nodos con fuego ya arrancan en nv4 (`redConFuego`) | 0:00 |
| 2 | Autocompradores de Estratos, Permeabilidad y Presión; los estratos arrancan abiertos | **Hecho**: autocomprador de Estratos (`fundicion.auto_estratos_fundiciones` = 2) y `abrirLlenos` desde la 1.ª Fundición | 0:59 |
| 3 | Autocompradores de las mejoras de la Escarcha | Hoy los da Deshielo automático (nodo de fuego); pasan a este hito | 2:08 |
| 4 | **Fundición automática** | Hoy se activa con Memoria eterna; pasa a este hito. Las partidas beta que ya la tienen prendida la conservan | 2:09 |
| 5 | Compresiones conservadas siempre; Cascada y Mutaciones arrancan en su máximo de la Capa 1 | Memoria eterna ya conserva 11 compresiones | 2:10 |
| 16 | Cada vuelta arranca con 1e50 Cristales | — | 2:21 |
| 164 | **Termostato**: el ciclo caliente/frío se alterna solo | — | 3:49 |
| 321 | La Lupa se reubica sola según la etapa de la vuelta | — | 6:10 |
| 370 | Las bifurcaciones cambian solas según el modo | — | 9:39 |

## Deshielo, nodo de fuego nuevo

Como sus autocompradores pasan al hito 3, **Deshielo automático** pasa a ser **Deshielo**: Enfriar descarga más rápido (niveles de Refrigerante gratis, en config). Quien ya lo tenía lo conserva con el efecto nuevo y además recibe el hito 3 si tiene 3+ Fundiciones.
