# Pulido · Limpieza

Reemplaza en parte [../escarcha_reliquias.md](../escarcha_reliquias.md), [../escalado_ignicion.md](../escalado_ignicion.md) y [../horno.md](../horno.md).

- **Se va el Pulido de reliquias.** Las Esquirlas gastadas en él se devuelven.
- **El Relicario es una pantalla resumen:** las 3 reliquias engarzadas, su nivel y el Recocido. Sin inventario para mirar. El Relicario de fuego ya es todo automático: solo se esconde el inventario.
- **Esquirla de fuego sale** (las Brasas gastadas se devuelven). Su lugar en la pantalla de la Escarcha lo toma el **Refrigerante** (con Esquirlas). El simulador compensa el ×1,02 que perdía la Temperatura.
- **Geoda queda**, pagándose con Brasas como desde el 2026-11-27.
- **Templado del Horno pasa a llamarse Recocido** (así se trata el vidrio en un horno), para no confundirlo con Temple ni Templanza. Mismo efecto, reforzado por el Temple. Textos en `src/strings`, clave de guardado sin cambiar o con migración.
- **El reparto del calor** reparte la Temperatura actual (no la permanente), así que cambia con el ciclo, y la Lupa lo modifica ([calor_temple.md](calor_temple.md)).
- Pasada visual de toda la Capa 2 en 390×844, 360×640 y PC: que cada pantalla muestre cómo se conecta con las otras (por ejemplo, en el Horno se ve de dónde viene el calor).
