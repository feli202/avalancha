# Capa 1 · Interfaz de la Arena

Componentes: `src/ui/App.svelte`, `Tienda.svelte`, `Pila.svelte`, `Sismografo.svelte`, `Titulo.svelte`, `Paneles.svelte`, `Pantalla.svelte`, `Logros.svelte`, `Estadisticas.svelte`, `Opciones.svelte`, `Ayuda.svelte`, `ComoFunciona.svelte`. Estado y bucle: `juego.svelte.ts`. Textos: `src/strings/es.ts` y `en.ts`. Estilo general: [../general/estilo.md](../general/estilo.md).

## Revelado progresivo (`revelado` en config)

Hasta el primer toque solo está la pila (al que mira sin tocar se le abre todo a los `primer_toque_s`, 12 s). Después, de a una cosa cada `uno_cada_s` (2,5 s), en este orden:

| Cuándo | Aparece |
| --- | --- |
| Título (partida nueva) | Los granos caen a la vista de a uno (8 por segundo) y la pila se arma derrumbándose, arriba del nombre; en escritorio baja al centro al entrar |
| Inicio | Pila, Energía, pista "Tocá la pila" pegada al borde, hasta el primer toque |
| Primer toque | Avalancha con destello, sonido, "+N derrumbes" y la Energía que salta; sismógrafo |
| 5 de Energía | Tienda con Caudal; después, el ícono de Logros y el primer aviso de logro |
| Primer Caudal (o 40 de Energía) | Ámbar |
| 1e4 / 1e9 / 1e18 | Coral / Jade / Violeta (animación de su color recorriendo la pila) |
| Primer anillo | Indicador de anillos |
| 1e7 por primera vez | Barra de Compresión (bloqueada, meta 1e9) |
| Compresión 2 | Cascada (en cada corrida vuelve el candado si hay menos de 2) |
| Mutaciones disponibles | Mutaciones (ídem, con 5 compresiones y 1e120 de Energía) |

Por minuto de juego (`revelado.minutos`), en los huecos que deja la economía: 0:48 Ayuda · 2:12 Zoom · 3:36 Estadísticas · 6:12 modos ×10 y Máx · 7:30 Comprar todo · 8:42 camino al Infinito · 11:12 foto · 12:36 Aspecto (señala Ajustes) · 14:06 Cascada con candado y su requisito.

Cada aparición es una guía de una sola idea al lado de lo nuevo (`txt.guia.indicador`), o una frase arriba si no tiene guía; nunca las dos. `vistos.arranque` marca las partidas que empezaron con este orden: en las de antes, `vistosAlCargar` da todo por visto, sin guías.

## Inicio

El título sale siempre ("Continuar" con partida), sobre la pila quieta y lejos; la economía y el offline esperan. Al tocar Jugar la cámara se acerca, cae el primer grano y la interfaz aparece en orden. Debajo de "Continuar", la capa alcanzada y el tiempo jugado; la primera vez, la elección de estadísticas al pie. "Mientras no estabas" se muestra después de entrar: la Energía grande y una fila por cada cosa que creció (`Ausencia.antes` contra `Ausencia.s`).

## Distribución

- **Escritorio**: Energía y producción arriba a la izquierda (Densidad), pila en el centro exacto de la ventana (en ventanas angostas se achica, no se corre), tienda en columna a la derecha, sismógrafo y contadores (derrumbes/grano, anillos, escala) abajo, barra de Compresión abajo. Barra de capas a la izquierda (ver [../capa2/interfaz.md](../capa2/interfaz.md)).
- **Celular/tablet en vertical** (hasta 1100 px, `orientation: portrait`): pila arriba, tienda como hoja inferior deslizable apoyada en la barra de capas de abajo (`--nav`), Energía fija arriba. Comprimir o Infinito y Fundir van en `.pie`, fuera de lo que scrollea: se ven siempre, también en la PC; en el celular, uno al lado del otro. El canvas de la pila llega hasta arriba y hasta la tienda con el fondo difuminado. Un celular acostado usa el diseño de escritorio.
- **Carteles de lo nuevo** (`Ayuda.svelte`, `ubicarLibre`): al lado de lo que señalan, en el lugar más cercano que no tape otros controles; se cierran tocando cualquier control (después de 1,5 s) o a los 9 s.
- **Apaisada chica** (reproductor de itch.io, 640×360): columnas de 12,5 rem, letra al 87,5 %, `--pila-radio-max` ≥ 4 rem.
- La pila no se mueve nunca por la interfaz. Sin scroll de página (regla general).

## Tienda

Fila: nombre, nivel, efecto, costo, botón. Modo de compra ×1 / ×10 / Máx global; "Comprar todo" con la tecla M. Cada fila muestra su valor final y el tooltip la cuenta ("512 niveles × 27 Mutación × 2,21 Reliquia = 30.490 granos/s"); siempre en multiplicadores, nunca porcentajes. Filas con softcap: gema de hielo "∞".

## Iconos y paneles

Fila de íconos (foto, logros, estadísticas, ajustes, ayuda) en todas las capas. Paneles a pantalla completa (`Pantalla.svelte`) con barra fija (título, pestañas, cruz) y cuerpo que scrollea solo. Ajustes: Juego (por secciones: General, Sonido, Accesibilidad, Rendimiento, Teclado solo con mouse, Privacidad), Aspecto (paletas, efectos, marcos, fondos, cursor), Partida (guardar, exportar, importar; Respaldos; Ayuda; Borrar), Créditos (versión corta: la completa va en el título del renglón y en el reporte; línea de IA, Discord, itch.io).

Tarjeta de comunidad (`PopComunidad.svelte`, para todos): Discord e itch.io a la hora y a las dos horas de juego activo (pestaña visible, fuera del título), y a las tres la de las donaciones, que abre `Apoyo.svelte` (metas de US$ 25, 100, 250 y 1000; también desde Créditos y la pantalla del final); una vez cada una y nunca más; la cuenta va en el guardado (`avisoComunidad.ts`). No tapa el juego ni toma el foco: abajo al centro en PC, arriba de la hoja en el celular; espera si hay otro cartel, cinemática o cálculo de ausencia; se cierra con un toque (× o un link); con Reducir destellos aparece sin animación.

**Notaciones** (`formato.ts`, un solo formateador): científica, ingeniería, letras, en palabras, logarítmica, mixta y raras (pila en base 4, arena de la Tierra, romanos, binario, una banda, ciego). Por defecto hasta 999.999 con separador de miles y después `1,23e45`. NaN/Infinity → "—".
**Notaciones** (`formato.ts`, un solo formateador): científica, ingeniería, letras, en palabras, logarítmica, mixta y raras (pila en base 4, arena de la Tierra, romanos, binario, una banda, ciego). Por defecto hasta 999.999 con separador de miles y después `1,23e45`. NaN/Infinity → "—" Exponente ≥ 10.000 (estilo Revolution Idle, todas las que usan `cientifica` y la logarítmica): solo el exponente abreviado, `1e87000` → `e8,7e4`, `1e800000` → `e8e5`, `1e1e15` → `e1e15`; si el exponente del exponente pasa de 9.999 se apila otra e (`ee1,2e5`, inalcanzable con break_infinity). Pila: `e` + el exponente en cuadraditos. Lectores de pantalla: `e8,7e4` → "diez a la 8,7 por diez a la 4".

**Foto del mandala**: guarda una imagen de la pila con el marco elegido. **Ayuda**: guías una sola vez por partida + la pantalla Ayuda (tecla H): una pestaña por capa alcanzada (la de Fuego solo en la beta, desde que se puede fundir) y una ficha por mecánica (qué es, cómo se desbloquea, cómo funciona, números que importan, consejo y "Para curiosos" con la fórmula y los valores actuales). Lo no descubierto sale como "???" con su requisito. La lista y los desbloqueos están en `src/ui/ayudaCapas.ts`, los textos en `txt.ayuda` y los números salen de config (`valores`); `tests/ayuda.test.ts` exige que cada mecánica del juego tenga su ficha. En celular se ve la lista o la ficha, una a la vez.

## Logros

- **Cursor** (Aspecto, solo con mouse; en touch el grupo no aparece): del sistema · Arena con todos los logros de la Capa 1 · Cristal con todos los de la Capa 2 · Brasa con la Ignición (`vistos.capa4`). `CURSORES` y `CURSOR_CAPA` en `src/ui/logros.ts`, dibujos de `scripts/cursores.mjs`, CSS en `src/ui/cursor.css`.
- **Capa 1**: 23 logros (grilla 6×4; el lugar 24 era Infinito en < 2 h, ahora secreto), umbrales en `config_capa1.json → logros`; cada uno da un cosmético (paleta, efecto de avalancha o marco, 8 de cada uno). Orden: primer derrumbe · 100 granos · avalancha de 1.000 · los cuatro colores · primer hito ×4 · anillo 10 · hasta el borde · alud (10.000) · primera Compresión · Compresión sin Ámbar · anillo 25 · mandala pleno (4 colores en 25) · Cascada al máximo · 10 Compresiones · corrida relámpago (< 8 min, sin contar la que termina en la Compresión 1) · piloto automático · primera Mutación · Densidad ^2 · anillo 50 · avalancha de 1e6 · Mutaciones al máximo · Densidad ^3 · Infinito.
- **Capa 2** (pestaña propia desde el primer Infinito, 15): Primer Cristal, Sin techo (Romper), 10 Infinitos, Huecos (Vacancia), Fuera de lugar (Dislocación), Espejada (Macla), Grano ajeno (Impureza), Primera helada, Quebrar el hielo, Anillo de hielo, Sin aliento (Fatiga), Grano por grano (Frontera), Burbuja (Inclusión), Amorfo (Vidrio), Cristalización total (1e308). `src/ui/logros.ts`.
- **Recompensas** (para todos, 2026-12-23): cada logro de las tres capas da algo en el juego además de su aspecto. Números en `config_capaN.json → recompensas` ({efecto: valor}), lectura en `src/core/recompensas.ts` (`bono(s, k)`), texto "Da: …" en `src/ui/recompensas.ts` (`daLogro`). El estado los lleva en `State.logros`, que sobrevive a todos los reinicios y al cargar se deriva de los logros de la partida: una partida vieja recibe lo que ya ganó. La línea "Da:" se ve siempre, también antes de conseguirlo, con su tipo (Multiplicador, Divisor, Bono, Automatización, Comodidad, Desbloqueo). El botón **Con recompensa pendiente** deja solo los que faltan. Los secretos dan solo un aspecto y, sin conseguir, dicen "Da: algo estético".
  - **Arena (23)**: Primer derrumbe: Puñado de 10 granos · 100 granos: Energía ×1,5 · Avalancha de 1.000: La pila arranca con 64 granos · Los cuatro colores: Violeta ÷100 · Primer ×4: Caudal ÷10 · Anillo 10: El multiplicador de los anillos cuenta 1 más · Hasta el borde: Caudal ×1,25 · Alud: Mantené apretada la pila para soltar Puñados seguidos · Primera Compresión: Autocomprador de Caudal desde la Compresión 1 · Sin Ámbar: Ámbar ÷100 · Anillo 25: Cascada ÷1.000 · Mandala pleno: Energía ×1,5 · Cascada al máximo: Exponente c de la Cascada +0,01 · 10 Compresiones: Mutaciones ÷1.000 · Corrida relámpago: Compresiones 11 a 17 ÷1.000 · Piloto automático: Autocompradores ×2 más seguido · Primera Mutación: Coral ÷10 · Densidad ^2: Densidad +0,005 · Anillo 50: Multiplicador por anillo +0,005 · Avalancha de 1e6: Fuera de línea cuenta hasta 4 h · Mutación total: Nivel máximo de las Mutaciones +1 · Densidad ^3: Densidad +0,005 · Infinito: Energía ×1,5.
  - **Cristalización (15)**: Primer Cristal: Cristales ×2 · Sin techo: Abrir estratos ÷10 · 10 Infinitos: Nodos del anillo 2 ÷10 · Huecos: Defectos nv2 ÷100 · Fuera de lugar: Defectos nv3 ÷1.000 · Espejada: Defectos nv4 ÷1.000 · Grano ajeno: Flujo de los Estratos ×1,25 · Primera helada: Defectos II ÷100.000 · Quebrar el hielo: Esquirlas al romper ×2 · Sin aliento: Germen ÷100.000 · Grano por grano: Frío · Sedimento II ÷100.000 · Burbuja: Capilaridad · Cristalografía II · Abismo ÷100.000 · Amorfo: Ruptura II ÷1e10 · Anillo de hielo: Nodos del anillo 3 ÷1e25 · Cristalización total: Mejoras de los Estratos ÷1.000.
  - **Fuego (19)**: Primera chispa: Brasas de cada Fundición +1 · Lava en las venas: Lecho infinito · Escarcha eterna · Resonancia ÷2 · Primer vidrio: Vidrio por segundo ×2 · Soplador: Mejoras del Horno ÷10 · Al rojo vivo: Calor de la pila ×1,25 · Invierno eterno: Refrigerante gratis: +1 nivel · Relámpago: Máximo de V, el premio por vuelta rápida: +0,5 · Punto de fusión: Desborde ÷2 · Brasero: Brasas al fundir ×1,25 · Fragua: Metamorfosis · Fallas ÷2 · Sin límites: Fusión del Infinito ÷2 · Más allá: Relicario de fuego ÷2 · Manos libres: Fallas profundas ÷2 · A fondo: Fusión ÷2 · Red ardiente: Brasas al fundir ×1,5 · Al rojo blanco: Temperatura de equilibrio +100 K · Ignición: Cada vuelta arranca con 1e100 Cristales (con el hito de Fundición) · Todo falla: Reliquias engarzadas ×1,25 · e1000: Cristales ×10.000.000.000.
  - **Vacío (18, beta)**: tabla en [../capa4/logros.md](../capa4/logros.md).
  - Secretos de fuego: A fuego lento, fondo Rescoldo · Jugar con fuego, efecto Llamarada · Leña al fuego, la brasa del Motor chispea al tocarla · Fénix, marco Alas (el único que no gira) · Hielo y fuego, paleta del mismo nombre.
- **Secretos**: 19 (`config_capa1.json → secretos`, `src/ui/secretos.ts`), entre ellos Témpano y Terco. Regla (2026-11-28): un logro que se puede perder para siempre va como secreto con pista tipo proverbio, con el mismo id (quien lo tenía lo conserva). Por eso **Infinito veloz** (Infinito en < 2 h de juego, paleta Oro viejo) es secreto; su condición vive en `SECRETOS_ESTADO` (`logros.ts`). Los demás visibles se pueden conseguir en cualquier corrida posterior (Corrida relámpago, Compresión sin Ámbar…). Los secretos no tocan el balance; ids de Steam listos.

## Debug (solo `import.meta.env.DEV`)

`Debug.svelte`: velocidad ×1/×10/×50, dar Energía, saltar a la Compresión N, exportar estado. No entra en la build.

Cinemáticas (todas las capas): `rodar` en `juego.svelte.ts` corre el reloj y cobra una sola vez; la primera vez se ven enteras (`vistos.cine_*`) y después se saltan con el botón "Saltar" o Escape (`Cinematica.svelte`, que también pone su sonido). Gesto de los botones y salto del nivel comprado: `gesto.ts`. Los números de la cabecera que cambian de golpe se cuentan hasta el valor nuevo (`Numero.svelte`).

## Ráfaga y toques (pulido final, 2026-12-28)

- **Ráfaga** (`src/ui/rafaga.ts`): con Compresiones seguidas, tampoco un Infinito suelto vacía la pila de pantalla. La Energía y "por segundo" muestran el mayor valor de los últimos 10 s (`Pico`, `src/ui/pico.svelte.ts`); la economía no cambia.
- **Toque:** cada Puñado a mano muestra junto al dedo la Energía que dio ("por segundo" cuenta solo el Caudal).
- **Comprimir listo** lleva marco. En 360×640, con Comprimir y Fundir en el pie y la hoja baja, x1 / x10 / Máx se esconden hasta subirla.
- **Carteles de ayuda:** además de los controles, evitan tapar textos y números (`TEXTOS`, `src/ui/Ayuda.svelte`).
