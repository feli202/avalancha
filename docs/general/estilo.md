# Estilo: visual, sonido, accesibilidad y textos

## Reglas fijas

- **Pantallas sin scroll**: cada pantalla entra entera en 1366×768 y 390×844 (también 360×640). Una lista larga scrollea solo su caja.
- **Valores como multiplicadores o notación matemática** (×3, ^1,015, +0,02 a c, × (1 + 0,3 × nivel)), nunca porcentajes.
- **Textos** en español rioplatense e inglés, solo en `src/strings/es.ts` y `en.ts` (nunca en componentes). El nombre es "Avalancha" en todos los idiomas. Dudas del inglés: `marketing/textos_en_dudas.md`.
- La pila no se mueve nunca por la interfaz.
- Nada "de IA": sin tarjetas con sombra y gradiente genéricas, sin emojis, sin `backdrop-filter`.

## Identidad visual

- Fondo azul noche casi negro `#07080F` con viñeteado suave.
- Colores de interfaz: Ámbar `#FFB547`, Coral `#FF6B6B`, Jade `#2DD4A7`, Violeta `#9B7BFF`.
- En la pila el brillo va al revés de la frecuencia: Ámbar (3 granos, ~59 %) arena al atardecer `#8A5320` sin luz propia, Coral `#A4574F`, Violeta `#AD9ADA` (vacías, ~14 %) y Jade `#4AC1A1` (1 grano, ~5 %, el que más brilla) con luz propia (antes `#3FE0B4` y `#C2A8FF`; bajados para los ojos). Paletas alternativas (logros, daltonismo) en `src/render/paletas.ts`.
- Arena seca: grano de 3 px CSS contrastado con granos sueltos de 7 px más claros (`lienzo.ts`).
- Tipografía Space Grotesk (`@fontsource/space-grotesk`), cifras tabulares.
- Arena: una sola familia de controles (la de la tienda: pestañas de texto con línea, sin tarjetas, píldoras ni vidrio). Capa 2: placas de hielo y gemas de hielo; Capa 3: placas y gemas de fuego (`.placa.fuego`, `.gema.fuego`) ([../capa2/interfaz.md](../capa2/interfaz.md)).
- **Material por capa**: un panel o botón es del material de lo que trata. Lo de todo el juego (Mientras no estabas y su barra de cálculo, aviso de versión, Instalar, traer partida de itch/Safari, tarjeta de comunidad, estadísticas del título, guardado dañado, otra pestaña) va con el estilo de la Arena: `.placa.base` (caja recta, línea de 1 px) y `.gema.base` (texto con línea), acento ámbar. Lo de la Capa 2, hielo; lo de la Capa 3 (Fundición, puerta de la beta, ficha del Motor), fuego. `tests/botones_capa.test.ts` lo controla por archivo.
- **Cursor**: cosmético de logros (uno por capa, ver `docs/capa1/interfaz.md`). Punta facetada en SVG con los materiales de los íconos de la barra de capas (arena ámbar, gema de hielo, roca con grietas de lava), pasada a PNG 1x/2x con `node scripts/cursores.mjs` (Edge). Sobre lo clickeable se enciende con brillo y destello; con Reducir destellos, encendido sin brillo. En los componentes: `cursor: var(--mano, pointer)` y `var(--flecha, default)`, nunca `pointer`/`default` a secas.
- Animaciones CSS continuas solo con `transform`/`opacity` (nada de animar `text-shadow`, `filter`, `box-shadow`).

## Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

- Escala pentatónica de Re para todo lo tonal.
- Derrumbes: textura granular cálida, volumen/largo/tono según la avalancha; los seguidos bajan de volumen. Avalanchas grandes: golpe grave con cola. Compras: campana distinta por color. Hitos: acorde breve. Compresión: implosión y acorde. Infinito: crescendo, silencio y acorde.
- Música generativa (pad) que gana una capa por color desbloqueado.
- Lo automático no suena; como mucho 4 sonidos a la vez; el mismo no se repite antes de 80 ms; "Comprar todo"/"Máx" suenan una vez.
- Volúmenes general / efectos / música. Arranca con la primera interacción. El AudioContext se suspende tras 4 s sin sonido (sin música o volumen 0).

## Accesibilidad

- **Destellos de la pila**: con cualquier ajuste, nunca más de 3 por segundo en un área grande (WCAG 2.3.1; ver [../capa1/pila.md](../capa1/pila.md), Ojos).
- **Reducir destellos** (Ajustes → Juego, prendido por defecto): compras automáticas sin destello ni sonido, nada cambia de brillo más de 3 veces por segundo; en la pila, las celdas se funden más lento y el destello de derrumbe es la mitad.
- **Reducir movimiento** (aparte; por defecto sigue `prefers-reduced-motion`): apaga destellos de la pila, escarcha, reflejos, rotación del marco; en `<html>` deja los bucles CSS en una vuelta y transiciones instantáneas.
- Paleta para daltonismo (las alturas también se distinguen por brillo).
- Todo jugable con teclado. Botones táctiles de 44 px en el celular.
