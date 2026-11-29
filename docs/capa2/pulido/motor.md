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
