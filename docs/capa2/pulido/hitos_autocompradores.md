# Pulido · Hitos de Fundición y autocompradores de la Capa 1

Reemplaza en parte la Fundición automática de [../escalado_ignicion.md](../escalado_ignicion.md) y Deshielo automático de [../red_fuego.md](../red_fuego.md).

## Dónde se ven

En la beta no hay pantalla de la Fundición (Fundir es una fila de la Arena). Los hitos van en una **sección "Hitos" del Motor** ([motor.md](motor.md)): escalera visual con barra de progreso, el próximo destacado y los ganados encendidos. Debajo de la fila de Fundir de la Arena, una barrita con el próximo hito. En Automatización solo quedan las filas para prender, apagar y configurar los autocompradores ya ganados.

Se ganan por cantidad de Fundiciones y no se pierden nunca. Partidas que ya tienen Fundiciones reciben los hitos al cargar.

## La escalera

Las cantidades de Fundiciones son del pulido original y **las fija el simulador**: hoy una partida hace ~110 Fundiciones con vueltas de 1,5–2 min antes de la Fusión, así que con estas cantidades los hitos 8–30 llegarían todos antes de las 4:30. Se mantiene el orden; el prompt 2 pone los números para que sigan [ritmo.md](ritmo.md).

| Fundiciones (inicial) | Qué se gana | Qué ya existe |
|---|---|---|
| 1 | Autocomprador de la Red (sube los nodos hasta nv4 en buen orden); Infinito automático desde el inicio de la vuelta | Memoria eterna ya da Memoria al máximo (confirmar si cubre el Infinito automático); los nodos con fuego ya arrancan en nv4 (`redConFuego`) |
| 2 | Autocompradores de Estratos, Permeabilidad y Presión; los estratos arrancan abiertos | **Hecho**: autocomprador de Estratos (`fundicion.auto_estratos_fundiciones` = 2) y `abrirLlenos` desde la 1.ª Fundición |
| 3 | Autocompradores de las mejoras de la Escarcha | Hoy los da Deshielo automático (nodo de fuego); pasan a este hito |
| 4 | Compresiones conservadas siempre; Cascada y Mutaciones arrancan en su máximo de la Capa 1 | Memoria eterna ya conserva 11 compresiones |
| 5 | Cada vuelta arranca con 1e50 Cristales | — |
| 8 | **Termostato**: el ciclo caliente/frío se alterna solo | — |
| 12 | Fundición automática | Hoy se activa con Memoria eterna; pasa a este hito. Las partidas beta que ya la tienen prendida la conservan |
| 20 | La Lupa se reubica sola según la etapa de la vuelta | — |
| 30 | Las bifurcaciones cambian solas según el modo | — |

## Deshielo, nodo de fuego nuevo

Como sus autocompradores pasan al hito 3, **Deshielo automático** pasa a ser **Deshielo**: Enfriar descarga más rápido (niveles de Refrigerante gratis, en config). Quien ya lo tenía lo conserva con el efecto nuevo y además recibe el hito 3 si tiene 3+ Fundiciones.
