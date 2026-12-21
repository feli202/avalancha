# Capa 1 · Interfaz de la Arena

Componentes: `src/ui/App.svelte`, `Tienda.svelte`, `Pila.svelte`, `Sismografo.svelte`, `Titulo.svelte`, `Paneles.svelte`, `Pantalla.svelte`, `Logros.svelte`, `Estadisticas.svelte`, `Opciones.svelte`, `Ayuda.svelte`, `ComoFunciona.svelte`. Estado y bucle: `juego.svelte.ts`. Textos: `src/strings/es.ts` y `en.ts`. Estilo general: [../general/estilo.md](../general/estilo.md).

## Revelado progresivo (`revelado` en config)

| Cuándo | Aparece |
| --- | --- |
| Inicio | Pila, Energía, pista "Tocá la pila" |
| Primer derrumbe | Derrumbes por grano |
| 5 de Energía | Tienda con Caudal |
| 8 de Energía | Ámbar |
| 1e4 / 1e9 / 1e16 | Coral / Jade / Violeta (animación de su color recorriendo la pila) |
| Primer anillo | Indicador de anillos |
| 1e7 por primera vez | Barra de Compresión (bloqueada, meta 1e10) |
| 1e7 por primera vez | Pestañas Cascada y Mutaciones con candado y su requisito ("Se abre con 2 compresiones (llevás N)") |
| Compresión 2 | Cascada (sin candado; en cada corrida vuelve el candado si hay menos de 2) |
| Mutaciones disponibles | Mutaciones (ídem, con 5 compresiones y 1e120 de Energía) |

Cada aparición: una frase de una línea, sin modales.

## Inicio

El título sale siempre ("Continuar" con partida), sobre la pila quieta y lejos; la economía y el offline esperan. Al tocar Jugar la cámara se acerca, cae el primer grano y la interfaz aparece en orden. "Mientras no estabas" se muestra después de entrar.

## Distribución

- **Escritorio**: Energía y producción arriba a la izquierda (Densidad), pila en el centro exacto de la ventana (en ventanas angostas se achica, no se corre), tienda en columna a la derecha, sismógrafo y contadores (derrumbes/grano, anillos, escala) abajo, barra de Compresión abajo. Barra de capas a la izquierda (ver [../capa2/interfaz.md](../capa2/interfaz.md)).
- **Celular/tablet en vertical** (hasta 1100 px, `orientation: portrait`): pila arriba, tienda como hoja inferior deslizable apoyada en la barra de capas de abajo (`--nav`), Energía fija arriba. El canvas de la pila llega hasta arriba y hasta la tienda con el fondo difuminado. Un celular acostado usa el diseño de escritorio.
- **Apaisada chica** (reproductor de itch.io, 640×360): columnas de 12,5 rem, letra al 87,5 %, `--pila-radio-max` ≥ 4 rem.
- La pila no se mueve nunca por la interfaz. Sin scroll de página (regla general).

## Tienda

Fila: nombre, nivel, efecto, costo, botón. Modo de compra ×1 / ×10 / Máx global; "Comprar todo" con la tecla M. Cada fila muestra su valor final y el tooltip la cuenta ("512 niveles × 27 Mutación × 2,21 Reliquia = 30.490 granos/s"); siempre en multiplicadores, nunca porcentajes. Filas con softcap: gema de hielo "∞".

## Iconos y paneles

Fila de íconos (foto, logros, estadísticas, ajustes, ayuda) en todas las capas. Paneles a pantalla completa con barra fija y cuerpo que scrollea solo. Ajustes: Juego (notaciones, tasa 15/30/60, Reducir destellos, Reducir movimiento, ahorro de batería, idioma, sonido), Aspecto (paletas, efectos, marcos, fondos, cursor), Partida (exportar/importar, respaldos, instalar), Avisos, Créditos (versión `1.0.0 · fecha · commit`, línea de IA, Discord, itch.io).

Tarjeta de comunidad (`PopComunidad.svelte`, para todos): Discord e itch.io a la hora y a las dos horas de juego activo (pestaña visible, fuera del título), dos veces por partida y nunca más; la cuenta va en el guardado (`avisoComunidad.ts`). No tapa el juego ni toma el foco: abajo al centro en PC, arriba de la hoja en el celular; espera si hay otro cartel, cinemática o cálculo de ausencia; se cierra con un toque (× o un link); con Reducir destellos aparece sin animación.

**Notaciones** (`formato.ts`, un solo formateador): científica, ingeniería, letras, en palabras, logarítmica, mixta y raras (pila en base 4, arena de la Tierra, romanos, binario, una banda, ciego). Por defecto hasta 999.999 con separador de miles y después `1,23e45`. NaN/Infinity → "—".
**Notaciones** (`formato.ts`, un solo formateador): científica, ingeniería, letras, en palabras, logarítmica, mixta y raras (pila en base 4, arena de la Tierra, romanos, binario, una banda, ciego). Por defecto hasta 999.999 con separador de miles y después `1,23e45`. NaN/Infinity → "—" Exponente ≥ 10.000 (estilo Revolution Idle, todas las que usan `cientifica` y la logarítmica): solo el exponente abreviado, `1e87000` → `e8,7e4`, `1e800000` → `e8e5`, `1e1e15` → `e1e15`; si el exponente del exponente pasa de 9.999 se apila otra e (`ee1,2e5`, inalcanzable con break_infinity). Pila: `e` + el exponente en cuadraditos. Lectores de pantalla: `e8,7e4` → "diez a la 8,7 por diez a la 4".

**Foto del mandala**: guarda una imagen de la pila con el marco elegido. **Ayuda**: guías una sola vez por partida + la pantalla Ayuda (tecla H): una pestaña por capa alcanzada (la de Fuego solo en la beta, desde que se puede fundir) y una ficha por mecánica (qué es, cómo se desbloquea, cómo funciona, números que importan, consejo y "Para curiosos" con la fórmula y los valores actuales). Lo no descubierto sale como "???" con su requisito. La lista y los desbloqueos están en `src/ui/ayudaCapas.ts`, los textos en `txt.ayuda` y los números salen de config (`valores`); `tests/ayuda.test.ts` exige que cada mecánica del juego tenga su ficha. En celular se ve la lista o la ficha, una a la vez.

## Logros

- **Cursor** (Aspecto, solo con mouse; en touch el grupo no aparece): del sistema · Arena con todos los logros de la Capa 1 · Cristal con todos los de la Capa 2 · Brasa con la Ignición (la Capa 3 no tiene logros; `vistos.capa4`). `CURSORES` y `CURSOR_CAPA` en `src/ui/logros.ts`, dibujos de `scripts/cursores.mjs`, CSS en `src/ui/cursor.css`.
- **Capa 1**: 23 logros (grilla 6×4; el lugar 24 era Infinito en < 2 h, ahora secreto), umbrales en `config_capa1.json → logros`; cada uno da un cosmético (paleta, efecto de avalancha o marco, 8 de cada uno). Orden: primer derrumbe · 100 granos · avalancha de 1.000 · los cuatro colores · primer hito ×4 · anillo 10 · hasta el borde · alud (10.000) · primera Compresión · Compresión sin Ámbar · anillo 25 · mandala pleno (4 colores en 25) · Cascada al máximo · 10 Compresiones · corrida relámpago (< 8 min, sin contar la que termina en la Compresión 1) · piloto automático · primera Mutación · Densidad ^2 · anillo 50 · avalancha de 1e6 · Mutaciones al máximo · Densidad ^3 · Infinito.
- **Capa 2** (pestaña propia desde el primer Infinito, 9): Primer Cristal, Primera helada, Quebrar el hielo, Anillo de hielo, Sin aliento (Fatiga), Grano por grano (Frontera), Burbuja (Inclusión), Amorfo (Vidrio), Cristalización total (1e308). `src/ui/logros.ts`.
- **Secretos**: 19 (`config_capa1.json → secretos`, `src/ui/secretos.ts`), entre ellos Témpano y Terco. Regla (2026-11-28): un logro que se puede perder para siempre va como secreto con pista tipo proverbio, con el mismo id (quien lo tenía lo conserva). Por eso **Infinito veloz** (Infinito en < 2 h de juego, paleta Oro viejo) es secreto; su condición vive en `SECRETOS_ESTADO` (`logros.ts`). Los demás visibles se pueden conseguir en cualquier corrida posterior (Corrida relámpago, Compresión sin Ámbar…). Sin efecto en el balance; ids de Steam listos.

## Debug (solo `import.meta.env.DEV`)

`Debug.svelte`: velocidad ×1/×10/×50, dar Energía, saltar a la Compresión N, exportar estado. No entra en la build.
