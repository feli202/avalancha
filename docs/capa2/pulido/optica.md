# Pulido · La Óptica (le da salida al Vidrio)

Piezas con niveles, en una sección nueva del Horno (la ficha del estrato 9). Precios en Vidrio con escalado fuerte, en config. Hoy el Vidrio solo compra las 5 mejoras del Horno; la Óptica es su segundo gasto.

| Pieza | Se paga con | Qué hace | Qué entrelaza |
|---|---|---|---|
| Lupa | Vidrio | El sector del reparto que elijas recibe más calor; los otros, un poco menos | Motor + calor |
| Prisma | Vidrio | Los 4 colores de la pila multiplican más, y más todavía con Temperatura actual alta | Capa 0 + calor |
| Espejo | Vidrio + Brasas | Copia el efecto de fuego de un nodo que elijas (a media fuerza, sube con niveles) | Red de fuego |
| Lente de hielo | Vidrio + Esquirlas | Mientras enfriás, la producción baja mucho menos | Temple + Escarcha |

- **Lupa:** se abre con **Temple 5**, junto con la primera bifurcación (por precio en Vidrio caía a las 0:48 o a las 2:20: el Vidrio está casi plano esa primera hora). El sector elegido × (1 + 0,3 · √nivel), los otros × 0,9. Se arrastra sobre un sector del anillo del Motor (el control circular y los colores de `COLOR_SECTOR` que ya existen). Hito de Fundición: se reubica sola según la etapa de la vuelta.
- **Prisma:** colores × (1 + 0,01 · nivel · (1 + (T actual − 300) / 1000)).
- **Espejo:** se abre con la **Fusión del Infinito** (como la Lupa con Temple 5: los precios de Vidrio son 1eN enteros y el Vidrio crece poco entre 3:30 y 5:00, así que por precio caía a las ~3:45 con 1e9 o a las 5:41 con 1e10). Se apunta a un nodo de fuego desde el panel del nodo en la Red; copia 0,5 + 0,1 por nivel; el primer nivel cuesta 1e9 de Vidrio y cada nivel además 20 · 2^nivel Brasas.
- **Lente de hielo:** enfriando, la producción usa la T actual + (1 − 0,8^nivel) de lo que bajó desde el pico.
- Costos en Vidrio (log10): c0 + paso · L + cub · L³ / 6, en `config_capa2.json → pulido.optica` (calibrados para Prisma ~2:30, Espejo ~5:00, Lente ~7:30).
- Visual de cada pieza con la estética de vidrio (gotas del Horno). Se suma al Flujo y a "Qué te frena" del Motor ([motor.md](motor.md)).
- Las cargas 4 de los Defectos mejoran una pieza cada una ([defectos_giro.md](defectos_giro.md)).

## En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta)

- Núcleo: `src/core/optica.ts` (costos, aperturas, compras, Lupa, Prisma, Espejo, Lente), sin imports de `fuego.ts`. Guardado: `fuego.optica` (nivel de cada pieza), `fuego.lupa` (sector, `pila` por defecto) y `fuego.espejo` (nodo, `''` sin apuntar), con migración.
- **Lupa:** `calor` × `lupaX` (todo lo que lee el calor de un sector la usa). En el Motor es una lente de vidrio sobre el enchufe de su sector, con el ícono aumentado; se arrastra a otro sector (suelta en el enchufe más cercano en ángulo) o se mueve con las flechas. El sector con Lupa la muestra al lado de su nombre en el Reparto.
- **Hito `lupa_auto` (321 Fundiciones):** interruptor "Lupa" en Automatización → Fuego (grupo Óptica), solo con la Lupa comprada. Antes del primer Infinito de la vuelta va a Pila; después, al sector abierto con más parte del reparto. Simplificación: no mira qué fuente pasa del 40 % (el bot del simulador sí).
- **Prisma:** multiplica el exponente de colores y cauce (`formulas.ts`, junto al sector Pila), con la T que rinde.
- **Espejo:** `fuerzaFuego(s, id)` = 0 sin fuego, 1 con fuego, 1 + (0,5 + 0,1 (nv − 1)) si el Espejo lo copia. Se apunta desde la ficha del nodo en la Red ("Apuntar el Espejo acá"). Copiables (`ESPEJABLES`): los de efecto con número — Memoria eterna, Resonancia, Cristal fundido, Densidad ígnea, Inercia eterna, Magma, Hielo y fuego, Cristalografía II, Convección, Sedimento fundido, Compresión térmica, Eco del Horno y Abismo ardiente. Afuera: los de sí o no y **Ruptura II** (sube el exponente de las Brasas; el simulador solo probó el Espejo en Densidad ígnea).
- **Lente de hielo:** `tEfectiva` (enfriando: actual + (1 − 0,8^nv) × (pico − actual)) la usan `milesK` y por lo tanto el reparto, el Horno, Magma, la producción y el Prisma. El ciclo del Temple, el Termostato, "Qué te frena" y la Escarcha al enfriar siguen con la actual de verdad.
- **Motor:** Flujo con `vidrio.optica`, `brasas.espejo`, `esquirlas.lente` y `calor.lupa`; Qué te frena con `espejo_suelto`, `lupa_sin_calor` y `optica` (`pulido.frenos`).
- Visual: `src/ui/PiezaOptica.svelte` (vidrio ámbar con aro de latón como las gotas del Horno; la Lente, celeste con un cristal de escarcha).
- Tests: `tests/optica.test.ts` contra `capa2_optica.json` (`ref_capa2.py`: costos, calor por sector con Lupa, T efectiva y Prisma con Lente, Densidad con Espejo) + compras, Espejo, Lupa sola, Flujo, frenos y guardado.
- Falta: las cargas 4 que mejoran una pieza (fase 8, `defectos_giro.md`).
