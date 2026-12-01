# Pulido · Limpieza

Reemplaza en parte [../escarcha_reliquias.md](../escarcha_reliquias.md), [../escalado_ignicion.md](../escalado_ignicion.md) y [../horno.md](../horno.md).

- **Se va el Pulido de reliquias.** Las Esquirlas gastadas en él se devuelven.
- **El Relicario es una pantalla resumen:** las 3 reliquias engarzadas, su nivel y el Recocido. Sin inventario para mirar. El Relicario de fuego ya es todo automático: solo se esconde el inventario.
- **Esquirla de fuego sale** (las Brasas gastadas se devuelven). Su lugar en la pantalla de la Escarcha lo toma el **Refrigerante** (con Esquirlas). El simulador compensa el ×1,02 que perdía la Temperatura.
- **Geoda queda**, pagándose con Brasas como desde el 2026-11-27.
- **Templado del Horno pasa a llamarse Recocido** (así se trata el vidrio en un horno), para no confundirlo con Temple ni Templanza. Mismo efecto, reforzado por el Temple. Textos en `src/strings`, clave de guardado sin cambiar o con migración.
- **El reparto del calor** reparte la Temperatura actual (no la permanente), así que cambia con el ciclo, y la Lupa lo modifica ([calor_temple.md](calor_temple.md)).
- Pasada visual de toda la Capa 2 en 390×844, 360×640 y PC: que cada pantalla muestre cómo se conecta con las otras (por ejemplo, en el Horno se ve de dónde viene el calor).

## Hecho (2026-12-01, rama `julian/pulido-limpieza`)

- **Pulido de reliquias** (beta): no se ofrece desde la primera Fundición. Lo gastado no tenía registro: desde ahora `escarcha.pulido` cuenta las Esquirlas que se gastan en pulir (en la partida pública sigue existiendo) y al cargar una partida beta se devuelven (`devolverPulido`). Las pulidas antes de esto no se pueden saber y no se devuelven. `sim_capa2.py` ya no pulía; el bot de los tests (`tests/bot.ts`) tampoco desde la primera Fundición.
- **Relicario resumen** (`RelicarioResumen.svelte`, `relicarioResumen` = Fundiciones > 0): las engarzadas en una banda de hierro al rojo, qué las multiplica (Recocido del Horno, Temple, sector del Motor, Engaste de lava; cada fila lleva a su pantalla), el total y lo que llega a la Arena. Fusionar y engarzar las mejores son automáticos aunque los interruptores de la regla estén apagados (`fusionSola`, `elegir`); el tipo de la reliquia nueva se sigue eligiendo (sin Relicario de fuego). Al cargar se fusiona lo suelto (`ordenarResumen`), sin tocar lo engarzado (cargar dos veces da lo mismo).
- **Esquirla de fuego**: sale del estado (`CompraEsquirla` = `geoda`). Al cargar una partida beta se devuelven sus Brasas (Σ round(1 × 2^i), `brasasEsquirlaFuego`) y sus niveles solo cuentan para pasar la Temperatura vieja a la máxima (`temperatura.vieja.esquirla` en config). El simulador ya no la tenía desde la fase 4. La ficha de ayuda pasa a "Compras de la Escarcha" (Refrigerante con Esquirlas, Geoda con Brasas).
- **Recocido** y **reparto con la Temperatura actual**: ya estaban (fases 4 y 5).
- **Conexiones** (`Conexiones.svelte`, `src/ui/conexiones.ts`): debajo de las pestañas de la Cristalización, un caño con la pantalla al medio, lo que viene a la izquierda y lo que va a la derecha, cada boca con su número de ahora (brasa si es del fuego, hielo si es del frío) y un toque que lleva ahí (al Horno directo: `juego.horno`). El Horno muestra el calor (Temperatura actual) y su parte del Reparto; Escarcha, la descarga al Enfriar y el Refrigerante; Red, Cristales por Infinito y Brasas al fundir; Defectos, Brasas/Óptica/ciclo de las cargas; Relicario, Infinito/Recocido/Temple/Motor → Arena. En la Arena de PC, "Avalanchas +N K/s →" lleva al Motor. En el celular solo ícono y número; si no entra, la fila corre de costado en su caja, centrada en la pantalla actual. Capturas: `capturas/limpieza/` (`scripts/capturas-limpieza.mjs`).
