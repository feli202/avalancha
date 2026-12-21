# Capa 4 · Dirección de arte

**Un atlas estelar científico, no un fondo de pantalla espacial.** Cada pantalla es una lámina: negro, líneas finas color papel, escalas que miden algo y una sola cosa que emite luz, la estrella. Donde este doc choque con la estética de `supernova.md` ("azul y celeste hacia afuera", "polvo azul"), manda este.

La prueba de cada decisión: **si se puede borrar sin perder un dato, se borra.** Si una pantalla se pudiera usar en otro juego espacial, está mal.

## Prohibido

- Degradés violeta-azul-rosa. En general, cualquier degradé: los pasos son planos o tramados.
- Nebulosas genéricas, campos de estrellas aleatorios, destellos de lente.
- Neón, `box-shadow`/`text-shadow` de color, brillos en todo.
- Glassmorphism (`backdrop-filter`, paneles translúcidos), tarjetas redondeadas.
- Íconos de librería y emojis.
- Tipografías "futuristas" (Orbitron, Exo, Rajdhani y parecidas).
- Imágenes hechas con IA.
- Falsa ciencia: retículas, coordenadas, números o códigos de adorno que no miden nada.

## Sí

### La estrella
- **Es la pila de arena de verdad** (`Pila` de la Capa 1), pixelada, en píxeles enteros. No hay un sprite de estrella.
- Color de **cuerpo negro real** de su temperatura (`cuerpoNegro(T)`): 5.778 K es blanco apenas cálido, no amarillo; desde unos 10.000 K vira a azul y hacia 10^8 K casi no cambia más. En la Capa 4 la estrella nunca es violeta ni celeste flúor.
- La altura de cada celda da el nivel de brillo (así se lee el mandala). Los niveles son fijos y se mezclan con **trama de Bayer de 8×8**. Los granos más brillantes se queman hacia el blanco, como en una placa sobreexpuesta.
- El borde es más oscuro y más frío que el centro (oscurecimiento de limbo). La corona son puntos sueltos, cada vez más ralos, hasta 1,45 radios. En el Vacío no hay corona.
- Mandala: hay cantidades de granos que se leen mejor (6.500 en el celular y 12.000 en la PC). Elegirlas mirando.

### La luz
- **Sale solo de la estrella.** Las líneas cerca de ella son más claras y se apagan con la distancia. Lo que recibe su luz de lleno (rayos de la Gravedad, la cifra principal, el botón de la acción principal, lo activo) lleva su color; todo lo demás es papel.
- Las únicas excepciones son datos: los espectros y el ensayo a la llama. Van sin resplandor.

### Paleta (`render/tokens.ts`)
| Token | Qué es | Uso |
| --- | --- | --- |
| `--c4-negro` | `#000` | fondo, siempre liso |
| `--c4-estrella` | cuerpo negro a T | la estrella y lo que ilumina de lleno |
| `--c4-tinta` | papel, 0,92 | texto |
| `--c4-media` | papel, 0,68 | texto secundario (pasa 4,5:1) |
| `--c4-linea` | papel, 0,38 | ejes, marcos, botones |
| `--c4-fina` | papel, 0,17 | retícula; nunca texto que haya que leer |

El papel toma un 0,22 de la luz de la estrella: cambia con la Temperatura sin volver azul toda la pantalla (lo probamos al 1: parecía cualquier juego de ciencia ficción). Ningún otro color entra a la paleta.

### Elementos
- **Cada elemento se reconoce por su espectro de emisión real** (átomo neutro, 380–780 nm), con cada línea en su lugar y su color. Datos: `src/capas/capa4/espectros.json`, de [NIST ASD](https://physics.nist.gov/asd) (doi:10.18434/T4W30F). Son datos fácticos: se citan en los Créditos.
- El que no se tiene muestra las mismas líneas en gris, como una placa sin color. El color aparece al fabricarlo.
- **Ensayo a la llama** en alcalinos y alcalinotérreos: el símbolo toma ese color y la ficha muestra la llama tramada. Litio carmesí, Sodio amarillo, Potasio lila, Calcio rojo ladrillo. **Berilio y Magnesio no tiñen la llama:** van en papel. Los tonos se eligieron a ojo contra la descripción de los manuales; no salen de una medición.
- La tabla usa sus huecos reales: en el de arriba va la ficha con el espectro grande y su escala en nm; en el de abajo, el Núcleo. En vertical se acuesta (grupos en filas) y entra entera sin zoom.

### Constelación
- **Posiciones y brillos reales, de [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing), licencia [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)** (dominio público explícito): ascensión recta (P6257), declinación (P6258) y magnitud aparente en banda V (P1215 con P1227 = Q4892529).
- Se **controla** contra el Bright Star Catalogue de Yale, 5.ª ed. (Hoffleit y Warren, 1991), pero **no se copia de ahí**: la NASA lo lista como obra del gobierno de EE. UU., pero el paquete de Debian registra un copyright de los autores y dice que no se pueden redistribuir versiones modificadas. HYG tampoco: es CC BY-SA.
- Probado con siete estrellas de Orión (Wikidata / Yale). Cinco coinciden: Alnilam 1,69 / 1,70, Rigel 0,13 / 0,12, Saiph 2,06 / 2,06, Bellatrix 1,64 / 1,64 y Betelgeuse, que es variable, 0,42 / 0,50. **Dos no:** Mintaka 2,41 / 2,23 y Alnitak 1,77 / 2,05, sistemas múltiples donde cada catálogo mide distinto. Con una diferencia de más de 0,1 se elige a mano y se anota.
- El tamaño del punto sale de la magnitud, en pasos de lámina (1, 2, 3 px…), sin resplandor. Solo se dibujan las estrellas que son nodos.
- Pendiente para el prompt 6: elegir las 25 estrellas. El rombo de la Red no existe en el cielo, así que hay que buscar una región cuyas vecindades respeten qué nodo abre a cuál.

### Líneas, escalas y retículas
- Líneas de 1 px, color papel. El pozo de la Gravedad son **curvas de nivel** del potencial, como en un mapa topográfico: donde se juntan, cae a pique. Nada de grilla de malla en perspectiva.
- Cada escala mide un dato del juego: la regla del Colapso cuenta Colapsos arriba y kelvin abajo (logarítmica), el transportador del Vacío está en radianes, la escala del pozo en radios de la estrella.
- Rótulos con halo negro sobre las líneas, como en cartografía.

### Tipografía
- **Lekton** (OFL 1.1, `@fontsource/lekton`): monoespaciada, de trazo fino y parejo, angosta. Una sola familia en toda la capa.
- Escala: 13 marcas · 15 texto · 22 · 34 títulos · 64–88 la cifra de la pantalla. Mínimo 13 px para lo que hay que leer; 11–12 solo en marcas de escala.
- Sin mayúsculas espaciadas. Lekton no trae griego: π, λ o ☉ se dibujan o se escriben con palabras.

### Vacío a propósito
- Mucho negro sin nada. En el Vacío no hay barra de capas: quedan la pila, la cifra y la salida.
- π se ve como dos reglas alineadas: lo medido arriba, π abajo saliéndose de la pantalla. Los dígitos que coinciden se encienden y cada geometría cuelga del dígito que la abre.

## Qué hay hecho

- `src/capas/capa4/render/`: `color.ts` (cuerpo negro y longitud de onda), `espectro.ts`, `estrella.ts`, `tokens.ts`. Test: `tests/capa4_color.test.ts`, contra el iluminante A de la CIE, tablas de cuerpo negro publicadas y líneas conocidas.
- **Lámina de prueba** (solo con `npm run dev`, no entra en el build): `http://localhost:5173/src/capas/capa4/lamina/index.html`. Tres maquetas quietas con datos de ejemplo y un control de temperatura. Capturas: `node scripts/capturas-capa4.mjs` → `capturas/capa4_arte/`.
- Cada pantalla nueva de la capa pasa primero por esta lámina.
