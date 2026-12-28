# Capa 4 · Dirección de arte

**Un atlas estelar científico, no un fondo de pantalla espacial, hecho con la calidad de las Capas 1–3.** Misma familia (barra de capas, cabecera, pestañas, placas y gemas, Space Grotesk), con material propio: vidrio negro grabado, escalas que miden algo y una sola cosa que emite luz, la estrella. Todo lo que se mira se dibuja con shaders a los píxeles reales de la pantalla: en 4K hay más detalle, no lo mismo agrandado. Donde este doc choque con la estética de `supernova.md` ("azul y celeste hacia afuera", "polvo azul"), manda este.

La prueba de cada decisión: **si se puede borrar sin perder un dato, se borra.** Si una pantalla se pudiera usar en otro juego espacial, está mal.

## Prohibido

- Degradés violeta-azul-rosa. Un degradé solo vale si es luz de la estrella que cae.
- Nebulosas genéricas, campos de estrellas aleatorios, destellos de lente.
- Neón (líneas gruesas con halo), `text-shadow` de color, brillos en todo.
- Glassmorphism (`backdrop-filter`, paneles translúcidos), tarjetas redondeadas.
- Íconos de librería y emojis.
- Tipografías "futuristas" (Orbitron, Exo, Rajdhani y parecidas).
- Imágenes hechas con IA.
- Falsa ciencia: retículas, coordenadas, números o códigos de adorno que no miden nada.

## Sí

### La estrella (`render/estrella.ts`, WebGL2)
- **Es la pila de arena de verdad.** No hay un sprite. Se usa la pila resuelta más grande (`assets/pilas.bin`, hasta 518.892 granos) que dé 1,1 píxeles reales por celda: por eso en 4K aparecen los triángulos fractales.
- **Cada altura es una temperatura**: 0 granos a 0,5 T, 2 a 0,72 T, 3 a T, 1 a 1,45 T, cada una con su color de **cuerpo negro real** (`cuerpoNegro`). El tono de las celdas menos brillantes está exagerado a propósito (`TONO`): con el color exacto la estrella parecía de piedra.
- 5.778 K es blanco apenas cálido, no amarillo; desde unos 10.000 K vira a azul y hacia 10^8 K casi no cambia más. Nunca violeta ni celeste flúor.
- Bola con oscurecimiento de limbo, el centro sobreexpuesto, relieve en cada grano, convección lenta y una onda cada 9 s que nace en el centro y sigue por el pozo. Corona con plumas y espículas. **En el Vacío no hay corona**, ni bola: la pila plana.

### La luz
- **Sale solo de la estrella.** Las líneas cerca de ella son más claras y se apagan con la distancia. Lo que recibe su luz de lleno (rayos de la Gravedad, la cifra principal, el botón de la acción principal, lo activo) lleva su color; todo lo demás es papel.
- Las únicas excepciones son datos: los espectros y el ensayo a la llama. Llevan solo el velo que deja una línea fuerte en una placa.

### Paleta (`render/tokens.ts`)
| Token | Qué es | Uso |
| --- | --- | --- |
| `--c4-fondo` | la luz de la estrella, 0,014 a 0,075 | fondo: negro con apenas aire; en el Vacío, `#000` liso |
| `--c4-estrella` | cuerpo negro a T | la estrella y lo que ilumina de lleno |
| `--c4-tinta` | papel, 0,95 | texto |
| `--c4-media` | papel, 0,66 | texto secundario (pasa 4,5:1) |
| `--c4-linea` | papel, 0,38 | ejes, marcos, botones |
| `--c4-fina` | papel, 0,17 | retícula; nunca texto que haya que leer |

El papel toma un 0,22 de la luz de la estrella: cambia con la Temperatura sin volver azul toda la pantalla (lo probamos al 1: parecía cualquier juego de ciencia ficción). Ningún otro color entra a la paleta.

### Elementos
- **Cada elemento se reconoce por su espectro de emisión real** (átomo neutro, 380–780 nm), con cada línea en su lugar y su color. Datos: `src/capas/capa4/espectros.json`, de [NIST ASD](https://physics.nist.gov/asd) (doi:10.18434/T4W30F). Son datos fácticos: se citan en los Créditos.
- El que no se tiene muestra las mismas líneas en gris, como una placa sin color. El color aparece al fabricarlo.
- **Ensayo a la llama** en alcalinos y alcalinotérreos: el símbolo toma ese color y la ficha se enciende con él y muestra la llama (`render/llama.ts`). Litio carmesí, Sodio amarillo, Potasio lila, Calcio rojo ladrillo. **Berilio y Magnesio no tiñen la llama:** van en papel. Los tonos se eligieron a ojo contra la descripción de los manuales; no salen de una medición.
- La tabla usa sus huecos reales: en el de arriba va la ficha con el espectro grande y su escala en nm; en el de abajo, el Núcleo. En vertical se acuesta (grupos en filas) y entra entera sin zoom.

### Constelación
- **Posiciones y brillos reales, de [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing), licencia [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)** (dominio público explícito): ascensión recta (P6257), declinación (P6258) y magnitud aparente en banda V (P1215 con P1227 = Q4892529).
- Se **controla** contra el Bright Star Catalogue de Yale, 5.ª ed. (Hoffleit y Warren, 1991), pero **no se copia de ahí**: la NASA lo lista como obra del gobierno de EE. UU., pero el paquete de Debian registra un copyright de los autores y dice que no se pueden redistribuir versiones modificadas. HYG tampoco: es CC BY-SA.
- Probado con siete estrellas de Orión (Wikidata / Yale). Cinco coinciden: Alnilam 1,69 / 1,70, Rigel 0,13 / 0,12, Saiph 2,06 / 2,06, Bellatrix 1,64 / 1,64 y Betelgeuse, que es variable, 0,42 / 0,50. **Dos no:** Mintaka 2,41 / 2,23 y Alnitak 1,77 / 2,05, sistemas múltiples donde cada catálogo mide distinto. Con una diferencia de más de 0,1 se elige a mano y se anota.
- El tamaño del punto sale de la magnitud, en pasos de lámina (1, 2, 3 px…), sin resplandor. Solo se dibujan las estrellas que son nodos.
- **Las 25 (prompt 6)** son del Hexágono de Invierno y alrededores, con Betelgeuse (Memoria) cerca del centro. Las 36 líneas unen los mismos vecinos que la Red y ninguna cruza a otra ni pasa por encima de una estrella ajena. memoria = Betelgeuse · eco = Elnath · sedimentacion = Tabit · estratos = Rigel · defectos = Alzirr · ruptura = Mahasim · compactacion = 5 Tauri · presion = Arneb · engarces = Proción · cascada_plus = Aldebarán · mutacion_plus = ν Eridani · inercia = γ Monocerotis · cristalografia = Tejat · eco2 = Capella · germen = ε Persei · frio = Alcíone · compactacion2 = Menkar · sedimento2 = Rana · capilaridad = 54 Eridani · abismo = Phact · defectos2 = Sirio · engarces2 = α Monocerotis · cristalografia2 = δ Hydrae · deshielo = Pólux · ruptura2 = θ Geminorum. Las 25 difieren menos de 0,1 de Yale. Datos en `src/capas/capa4/constelacion.json`; proyección estereográfica, norte arriba y este a la izquierda, en `src/ui/constelacion.ts`.

### Las Capas 1–3 con esta piel (prompt 6)
- **Un solo lugar decide:** `src/ui/cielo.svelte.ts` pone la clase `cielo` y las variables en la raíz mientras la estrella está encendida. Las pantallas de las Capas 1–3 no importan nada de `capa4/`: usan esas variables o los componentes `EstrellaPiel` y `NubePiel`.
- Los colores fijos de esas pantallas son ahora `var(--br-7, #ff8a3d)`: familia (`br` brasa, `ce` ceniza, `fr` hielo) y claridad de 1 a 10. Sin la piel vale el respaldo, así que afuera de la Capa 4 no cambia nada. **Un color nuevo en esas pantallas va escrito así.**
- **Ámbar, Coral, Jade y Violeta** siguen siendo cuatro colores porque son un dato. Cada uno es una línea de emisión real: Sodio 589 nm, Hidrógeno 656, Magnesio 518, Calcio 423, con un velo de papel (`render/piel.ts`). Con Modo daltonismo quedan los del ajuste.
- **Arena:** cada celda es un grano que alumbra, con los mismos tonos que la estrella; si se eligió otra paleta, queda esa. **Estratos:** capas más brillantes hacia el centro. **Red:** la Constelación. **Escarcha:** la Nebulosa (`render/nube.ts`), polvo que solo se ve por la luz de la estrella; donde hay más polvo en el medio llega menos luz y más rojiza (extinción). **Motor:** la estrella en lugar del fuego, y el anillo como instrumento de vidrio negro. **Defectos:** placa de puntos sin contorno. **Relicario:** la banda, vidrio negro.
- Nombres: Motor → Núcleo, Red → Constelación, Escarcha → Nebulosa (desde el Boro). Solo en pestañas, títulos y enlaces; los textos largos siguen con el nombre de siempre y la Ayuda lo aclara (`pieles`).
- **Rendimiento:** la nube va a 12 cuadros por segundo y a un píxel por píxel CSS; Constelación, Defectos y Estratos no dibujan si nada cambia. Con Reducir destellos, nube y Núcleo quedan quietos y se redibujan solo si cambia un dato.
- Capturas: `node scripts/capturas-pieles.mjs` → `capturas/capa4_pieles/`.

### Líneas, escalas y retículas
- Líneas de 1 px, color papel. El pozo de la Gravedad son **curvas de nivel** del potencial, como en un mapa topográfico: donde se juntan, cae a pique. La tela es una malla 3D (`render/pozo.ts`) que solo se ve por la luz que le da la estrella; **sin meridianos**: con ellos era la grilla de ciencia ficción de siempre. Los rayos son hilos finos con granos de luz que viajan hacia afuera.
- Cada escala mide un dato del juego: la regla del Colapso cuenta Colapsos arriba y kelvin abajo (logarítmica), el transportador del Vacío está en radianes, la escala del pozo en radios de la estrella.
- La escena ocupa toda la pantalla y se apaga detrás de la cabecera y de la regla.

### Material (`render/vacio.css`)
- `.placa.vacio` y `.gema.vacio`: las formas de `hielo.css` en vidrio negro pulido, con el canto encendido por la estrella. `--luz-de` cambia de quién viene la luz (la ficha del Sodio, de su llama).

### Tipografía
- **Space Grotesk** para todo, como en las otras capas: la cifra grande arriba a la izquierda, 600, del color de la estrella.
- **Lekton** (OFL 1.1, `@fontsource/lekton`) solo para lo que mide: escalas, longitudes de onda, número atómico (clase `.esc`). No trae griego.
- Mínimo 13 px para lo que hay que leer; 10–12 solo en marcas y nombres dentro de una celda.

### Vacío a propósito
- Mucho negro sin nada. En el Vacío no hay barra de capas: quedan la pila, la cifra y la salida.
- La misma pestaña tiene dos caras: afuera, la pila de la partida con el transportador, π y el panel; adentro, solo la Energía, la salida y las tres mejoras. En el celular, afuera, el transportador chico va sin números.
- π se ve como dos reglas alineadas: lo medido arriba, π abajo saliéndose de la pantalla. Los dígitos que coinciden se encienden y cada geometría cuelga del dígito que la abre.

## Qué hay hecho

- `src/capas/capa4/render/`: `color.ts` (cuerpo negro y longitud de onda; test `tests/capa4_color.test.ts`), `tokens.ts`, `vacio.css`, `gl.ts` (bucle a 30 cuadros como mucho, nada con la pestaña oculta, libera al salir, quieto con "reducir movimiento"), `estrella.ts`, `pozo.ts`, `espectro.ts` (un solo contexto para las 27 placas), `llama.ts`.
- **Lámina de prueba** (solo con `npm run dev`, no entra en el build): `http://localhost:5173/src/capas/capa4/lamina/index.html`. Tres maquetas con datos de ejemplo y un control de temperatura. Capturas: `node scripts/capturas-capa4.mjs` → `capturas/capa4_arte/`.
- **Rendimiento** (AMD Radeon integrada, cuadro completo): Colapso 4,8 ms en 1366×768 y 20,6 ms en 3840×2160; Elementos y Vacío, menos de 3 ms. El tope a 30 cuadros es 33 ms. Falta medir en un celular real.
- **Ojos (WCAG 2.3.1, nunca más de 3 destellos por segundo):** una pila viva (Vacío, Antiarena, Expansión) funde cada celda hacia su altura nueva con τ = 0,25 s (`fundir` en `estrella.ts`), como la Arena y con cualquier ajuste. En ahorro va a 4 cuadros por segundo y no puede pasar de 2. El Pozo gravitatorio se hunde y vuelve fundiendo (0,8 s): estirar la pila de a poco daba hasta 5. Se mide con `node scripts/medir-destellos-capa4.mjs`; test `tests/capa4_destellos.test.ts`.
- **Geometrías en celular emulado** (390 × 844, densidad 3, CPU 4 veces más lenta, `scripts/medir-geometrias.mjs`, 2026-12-24): en la Arena ninguna de las nuevas rinde menos que la Cruz (36 cuadros por segundo la Cruz, 43 a 47 las otras), aunque el worker trabaja el doble (92 ms por segundo contra 167 a 192). Adentro del Vacío, 29 a 30 (el tope es 30) con todas. El Colapso, 18 a 21 con todas, igual que antes de las geometrías (20). La notebook estaba a batería y los valores absolutos bajan en cada corrida: sirven para comparar entre sí. **Falta un celular real.**
- **Grilla al máximo en celular emulado** (igual que arriba, `scripts/medir-universo.mjs`, 2026-12-24): Arena 31 a 33 cuadros por segundo con la Expansión al máximo, contra 23 (Cruz) y 36 (Radial) sin ella: la diferencia entre corridas es mayor que lo que cuesta. Memoria de la página, 26 a 30 MB contra 22 a 29. La pantalla de Expansión, 24 a 25 (19 los primeros segundos, mientras se llena la pilita) y 56 a 61 MB. **Falta un celular real.**
- **Materia oscura y Expansión (prompt 11):** la curva de rotación es un gráfico científico de línea fina, con barras de error y sin rellenos. El rojo del borde tiñe la luz de cada celda y la apaga; es el único rojo de la capa, porque mide el corrimiento. Capturas en `capturas/capa4_universo/`.
- **Celular bajo (prompt 13B):** en vertical y con 720 px de alto o menos (360×640, o un celular con la barra del navegador) cada pantalla se acomoda distinto: el número grande va al lado de los íconos, los otros datos en un renglón, y se van los párrafos que ya dice la guía. El corte está en `esBajo` (`Cabecera.svelte`) y en el `@media` de cada pantalla: se cambian juntos. En vertical, las gemas de varias líneas llevan la punta más corta (`--b`) que su relleno: si no, el texto pisa el bisel. El deslizador y la casilla de rombo son únicos para toda la capa (`vacio.css`).
- **Revisión de todas las pantallas:** `node scripts/revisar-capa4.mjs http://localhost:5173 capturas/capa4_revision celu` (también `pc`, `chico` y los tres con `-en`; de a uno, un minuto cada uno). Saca una captura de cada pantalla y avisa si la página scrollea, si un texto se corta o se pisa y si un botón queda tapado. En las pantallas de las Capas 1–3 marca de más lo que scrollea adentro de su caja.
- **Capturas de itch:** `node scripts/capturas-itch-capa4.mjs`, del build de producción, en `marketing/itch/capa4/`.
- Cada pantalla nueva de la capa pasa primero por esta lámina.
