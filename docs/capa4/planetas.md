### Planetas (antes, las reliquias)

- **Sin inventario.** Un planeta por tipo: Cauce (Litio), Cascada (Berilio), Mutaciones (Magnesio) y el **Cometa** (Calcio). Dan el mismo tipo de efecto que las reliquias.
- **Suben de nivel solos** cada segundo, según la velocidad de su órbita. El nivel es permanente.
- **Alimentan a la estrella:** la suma de sus niveles sube la velocidad de fusión y la Temperatura del Núcleo (mejora Acreción de la Nebulosa). Sin esto, ignorar las órbitas no costaba casi nada (×1,1 más tarde): su efecto de reliquia se pierde en el tamaño de los números.
- **Las órbitas siguen la ley real de Kepler:** cuanto más lejos, más lenta. Se elige el radio de cada órbita (con Masa solar): cerca sube rápido de nivel; lejos da más espacio a la Nebulosa.
- **Resonancias (Magnesio):** cuando dos períodos quedan en proporción 2:1 o 3:2, los dos planetas suben de nivel más rápido y el par empuja a la estrella (fusión ×1,6 y Temperatura del Núcleo ×1,1 por par; el doble con Titanio). Acomodar las órbitas para encadenar resonancias es un rompecabezas propio.
- **El Cometa:** órbita muy alargada. Cada vez que pasa cerca de la estrella da un golpe grande durante un rato, y conviene preparar la vuelta para ese momento.

### Cómo está hecho (prompt 7, beta)

- **Lógica:** `src/core/planetas.ts` (Kepler, resonancias, niveles, canales) y `src/capas/capa4/planetas.ts` (velocidad, mover, Argón, reemplazo). Comparada con el simulador en `tests/capa4_sim.test.ts`; reglas propias en `tests/capa4_planetas.test.ts`. Corre en cada tick, también fuera de línea.
- **Reemplazo por tipo:** Litio, Berilio y Magnesio sacan las reliquias de Cauce, Cascada y Mutaciones; las piezas de los otros tipos siguen hasta que su planeta exista. El planeta hereda lo mejor engarzado de su tipo en la vuelta (`estrella.hereda`) hasta el próximo Colapso y después vale por su nivel. Heredarlo para siempre se probó y acortaba la capa (Supernova 17:07, 18/20).
- **Migración:** una partida beta que ya tenía esos elementos se convierte al cargar, con la misma regla y sin perder poder.
- **Resonancia:** la razón de períodos tiene que caer a ×1,02 o menos de 2:1 o 3:2. En la lámina se marca donde los dos planetas se alinean con la estrella, que con una razón justa es siempre el mismo lugar.
- **Argón:** encadena 1:2:4 y paga cada cambio; si ya hay una cadena, no la toca. Viene prendido; se apaga en la pantalla o en Automatización.
- **Cometa:** órbita de 8 UA y excentricidad 0,9; el paso cercano está centrado en el perihelio y avisa al empezar.
- **Sistema planetario** (Engarces estelar): el quinto planeta repite el efecto del elegido. Se dibuja 60° adelante en la misma órbita, donde una órbita compartida es estable.
- **Pantalla** (`pantallas/Planetas.svelte`): vista desde arriba, órbitas a escala y movimiento con el período real (un año, unos 80 s). El deslizador o arrastrar la órbita prueban un radio sin pagar; la línea punteada, la regla de Períodos y los números muestran qué cambiaría. Sin ningún tipo de reliquia, el Relicario sale de la Cristalización.
- **Guías** `c4_planetas`, `c4_resonancias` y `c4_cometa`, con sus páginas en la Ayuda.
- **Constante nueva, a confirmar por Feli:** `planetas.radio_max` = 8 UA (el límite para alejar una órbita).
- **El mejor acomodo no es la cadena 1:2:4 del bot:** es 1 / 1 / 1,31 UA, dos en la misma órbita y el tercero en 3:2 con los dos; da de ×1,15 a ×1,27 niveles. Decide Feli si queda como hallazgo o si se prohíbe compartir órbita.
- Capturas y control de la pantalla: `node scripts/capturas-planetas.mjs`.
