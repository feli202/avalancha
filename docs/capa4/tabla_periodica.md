## Nucleosíntesis: la tabla periódica

**La tabla periódica es el mapa de la capa: 26 elementos, del hidrógeno al hierro, y cada uno trae una mecánica propia.** No es un árbol de habilidades más: los elementos se fabrican en la estrella. Se ve como la tabla real (filas 1 a 4 hasta el hierro), se puede girar y hacer zoom, y los que todavía no tenés aparecen apagados.

### Cómo se consigue un elemento

1. **El Núcleo fusiona.** El Horno de Fuego se vuelve el núcleo de la estrella y fusiona el último elemento que tenés en el siguiente. La velocidad depende de la **Temperatura actual** (el ciclo de calentar y enfriar sigue importando) y de la Masa solar.
2. **Cada elemento pide una Temperatura del Núcleo mínima**, cada vez más alta, como en las estrellas reales. **Alcanza con llegar una vez** (queda el récord); después la velocidad sigue a la Temperatura actual: (T / mínima)^0,5, hasta ×3. Costos, mínimas y minutos en `balance/config_capa4.json`.
3. **La primera fila (hidrógeno y helio) es gratis:** se consigue solo fusionando, con poco calor, **durante la primera vuelta**, antes del primer Colapso, y la acelera.
4. Desde el litio, cuando juntás suficiente cantidad del elemento nuevo, lo **comprás con Masa solar** y queda en la tabla para siempre.

### Las familias tienen una regla (y enseñan química real)

- **Gases nobles (He, Ne, Ar):** no reaccionan, “se cuidan solos”: **automatizan**.
- **Metales alcalinos (Li, Na, K):** muy reactivos, “explotan”: cada uno **abre un sistema grande**.
- **Alcalinotérreos (Be, Mg, Ca):** forman **planetas**.
- **Halógenos (F, Cl):** **espacio-tiempo**.
- **Metales de transición (Sc a Mn):** el **endgame**, más el Colapso automático, muy tarde.

| # | Elemento | Familia | Qué da |
| --- | --- | --- | --- |
| 1 | Hidrógeno | No metal | Enciende el Núcleo: empieza la fusión (gratis, en la primera vuelta) |
| 2 | Helio | Gas noble | Automatiza la Capa 1 entera (gratis, en la primera vuelta) |
| 3 | Litio | Alcalino | Abre los **Planetas**: el primero, Cauce |
| 4 | Berilio | Alcalinotérreo | Segundo planeta: Cascada |
| 5 | Boro | Metaloide | Abre la **Nebulosa** |
| 6 | Carbono | No metal | Abre el **nivel estelar** de la Constelación |
| 7 | Nitrógeno | No metal | La Constelación conserva sus niveles 1–4 entre Colapsos; Estratos y Horno arrancan llenos |
| 8 | Oxígeno | No metal | Termostato desde el inicio y más Temple por ciclo |
| 9 | Flúor | Halógeno | Abre el **Pozo gravitatorio** |
| 10 | Neón | Gas noble | Automatiza las Capas 2 y 3 (Infinito, Fundición, liberaciones, Defectos ya hechos) |
| 11 | Sodio | Alcalino | Abre **el Vacío (π)**: llega cerca de la vuelta 5 |
| 12 | Magnesio | Alcalinotérreo | Tercer planeta: Mutaciones. Abre las resonancias |
| 13 | Aluminio | Metal | El Vidrio y la Óptica pasan a ser permanentes |
| 14 | Silicio | Metaloide | Abre el **Telescopio**: piezas de Óptica nuevas, pagadas con Vidrio, que mejoran la Nebulosa y más adelante los detectores |
| 15 | Fósforo | No metal | Abre la **Velocidad de la luz** |
| 16 | Azufre | No metal | Más Radianes y una pila del Vacío más fuerte |
| 17 | Cloro | Halógeno | Abre el **Tiempo guardado** |
| 18 | Argón | Gas noble | Automatiza el Vacío y las órbitas de los planetas |
| 19 | Potasio | Alcalino | Abre la **Criticalidad** |
| 20 | Calcio | Alcalinotérreo | Cuarto planeta: el **Cometa** |
| 21 | Escandio | Transición | Abre la **Antiarena** |
| 22 | Titanio | Transición | Resonancias más fuertes; las geometrías ganadas se conservan siempre |
| 23 | Vanadio | Transición | Abre la **Materia oscura** |
| 24 | Cromo | Transición | **Colapso automático** (“apenas llegás” o “multiplicar mi Masa solar ×N”) |
| 25 | Manganeso | Transición | Abre la **Expansión del universo** |
| 26 | Hierro | Transición | No se puede fusionar: **Supernova** y fin de la capa ([supernova.md](supernova.md)) |

Cada elemento muestra al tocarlo un dato real corto (“el oxígeno que respirás se hizo en una estrella”): la capa enseña química sin decirlo.

### Cómo está hecho (prompt 5, beta)

- **Núcleo** (`src/capas/capa4/nucleo.ts`): las reglas de `ganar` y `fundir_nucleo` de `sim_capa4.py`, comparadas caso por caso en `tests/capa4_sim.test.ts` (150 pasos del Núcleo y los 26 efectos). Corre en cada tick, también con la Arena frenada, dentro de un Defecto y fuera de línea.
- **El Hidrógeno llega con el primer Infinito** de la capa y el Helio se suma solo. Desde el Litio, un elemento terminado espera a que lo compren y mientras tanto el Núcleo no fusiona el siguiente.
- **La Masa solar mueve la velocidad por la Gravedad**: comprime el Núcleo y sube su Temperatura. No hay un factor aparte, tampoco en el simulador.
- **Efectos** en `elementos` de `config_capa4.json`; los usan el simulador y `src/core/elementos.ts`. **Valen desde que se consigue el elemento**, sin esperar a la vuelta siguiente (con ese cambio el simulador sigue en 20/20; Supernova 18:51).
- **Funcionan ya:** H, He, Li, Be, B, C, N, O, F, Ne, Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca, Sc, Ti y Cr. Los demás dependen de sistemas que no existen y muestran "Próximamente". Al hacer un sistema, sumarlo a `SISTEMAS_HECHOS` en `sistemas.ts`.
- **Pantalla** (`pantallas/Elementos.svelte`; lugar, familia y llama en `tabla.ts`): arrastrar gira, rueda o pellizco acerca, y de cerca arrastrar mueve. Teclas en los controles de vista: flechas, + − 0. Un elemento recién comprado revela su espectro de violeta a rojo. Las líneas son de NIST (`render/espectro.ts`), citado en los créditos.
- **Guías** `c4_tabla`, `c4_nucleo` y `c4_familias`, con sus páginas en la Ayuda (pestaña Vacío).
- Capturas y control de la pantalla: `node scripts/capturas-tabla.mjs`.
