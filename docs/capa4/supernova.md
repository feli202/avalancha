## Supernova, estética y puente a la Capa 5

### La Supernova (fin de la capa)

- Llega con el **Hierro**: fusionarlo cuesta energía en vez de darla, el núcleo ya no se sostiene y la estrella colapsa por última vez.
- **Cinemática:** el núcleo se apaga, la estrella se hunde, silencio de un segundo y una explosión blanca que barre la pantalla. Quedan elementos brillantes que salen despedidos y, en el centro, un punto negro que se traga la luz: un **agujero negro**. Corte a negro: “Capa 5 próximamente”. Con “Reducir destellos”, la explosión es un fundido.
- **Pantalla de resumen** como las de las otras capas: tiempo, Colapsos, elementos, dígitos de π, mayor avalancha, foto de la estrella; descargable, con links a Discord e itch.io.

#### Cómo quedó (2026-12-24, beta)

- **El final** es `supernova(s)` en `src/capas/capa4/nucleo.ts` (los 26 elementos). El Hierro nunca se compra solo, ni con el automático de elementos: lo decide el jugador.
- **Cinemática** (`pantallas/Supernova.svelte`, `render/supernova.ts`, tiempos en `SUPERNOVA` de `juego.svelte.ts`): el Núcleo se enfría, la estrella cae de golpe, un segundo de silencio, **una sola** explosión blanca y salen los 26 elementos con su espectro real de NIST. El agujero negro no se dibuja: se ve por los granos que giran alrededor (Kepler) y por cómo dobla la luz. Corte a negro: “Capa 5 · próximamente”. Con “Reducir destellos”, un fundido sin blanco y con todo quieto.
- **Resumen** (`src/ui/resumen.ts`): tiempo, Colapsos, elementos, decimales de π, mayor avalancha y foto de la estrella. Se descarga como imagen y tiene los links a Discord e itch.io.
- **El final en la barra:** la silueta del agujero negro, con "El final" y un gracias (desde la 3.0.1 no se anuncia otra capa).
- **Probarlo:** Debug → “Capa 4: hasta el Manganeso” y comprar el Hierro en Elementos. Capturas: `scripts/capturas-supernova.mjs` → `capturas/capa4_supernova/`. Test: `tests/capa4_logros.test.ts`.

### Estética del vacío

Las reglas vigentes están en [arte.md](arte.md), que manda sobre esta lista.

- **Negro profundo.** La única fuente de luz es la pila, que brilla como una estrella: blanco en el centro, azul y celeste hacia afuera.
- **Lo demás se ilumina por la estrella:** paneles casi invisibles, bordes finos que reflejan su luz, números en blanco frío.
- **Las capas viejas cambian de piel:** la Arena con granos de luz, la Constelación de estrellas, la Nebulosa de polvo azul, el Horno como núcleo.
- **Mucho espacio vacío a propósito:** la capa tiene que sentirse inmensa y silenciosa. Sonido grave y lejano.
- Respetar “Reducir destellos” y el límite de 3 destellos por segundo.

### Puente a la Capa 5

- En la realidad, los elementos más pesados que el hierro solo nacen en supernovas y en choques de estrellas de neutrones. **La Capa 5 continúa la tabla periódica más allá del hierro.**
- El agujero negro del final apunta a la singularidad y al tiempo como tema de la Capa 5.
- La 3.0 es la versión final: la silueta de la barra dice "El final" y no se insinúa otra capa.
