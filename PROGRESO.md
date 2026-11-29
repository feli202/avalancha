# Progreso

Historia completa hasta la 1.0: `docs/historial/progreso_hasta_1.0.md` (no leer salvo pedido).

## Estado (2026-11-27)

**Versión 2.0.0 (lista, sin publicar: falta OK y push a `main`)**: Capa 2 pública para todos (sin `esBeta`; `fuego` se lee en toda partida), pantalla "Capa 2" renombrada Fundición, puerta de la beta apagada (`BETA_ABIERTA`) en la pantalla de la Capa 3, aviso de versión anuncia la Capa 2, `release/itch/changelog_2.0.md`, `marketing/itch/avalancha-web.zip` probado en `itch-falso`. `npm test` 579 en verde, tsc/svelte-check 0 errores, build sin errores. Tests viejos de "sin marca no hay fuego" cambiados a "se guarda igual". Pantallas de fuego no vueltas a mirar a mano tras sacar la marca.

**2026-11-27, pedidos sobre la 2.0 (sin publicar):** (1) Arena: las pestañas Cascada y Mutaciones se ven desde la barra de Compresión con candado y su requisito ("Se abre con 2 compresiones (llevás N)"; Mutaciones con 5 y 1e120), también en cada corrida en que se vuelven a cerrar (después de fundir mostraba Cascada Nv 0 sin poder comprarla). (2) Escarcha: Esquirla de fuego y Geoda se pagan con Brasas (2^L y 5^L), recalibrado (ver `docs/capa2/ritmo_balance.md`). (3) No existía el nodo de "Cristales/s = los de un Infinito": agregado como hito de Temperatura (3.000 K): Cristales/s = los del último Infinito (`fuego.ultimoInfinitoLog10`, con migración). Con "los del próximo Infinito" el Infinito automático en "multiplicar ×N" se trababa para siempre. Recalibrado (M 8, Esquirla de fuego ×1,02, cuatro nodos de fuego más baratos): `npm test` 580 en verde, tsc/svelte-check 0 errores, build ok; sim 19/20 (Ignición 9:45); `test:capa2` 18/20 (Ignición 9:47; Inercia eterna 4:30 y 3.000 K 8:31 apenas fuera de ±30 min) y además fallan, como antes, el hueco (53 min) y ahora la Presión (42,2 %, máx 40 %). Mirado en 1366×768 y 390×844 (pestañas con candado, Escarcha con costos en Brasas y compra, aviso del hito); nunca en un celular real, fps no medidos.

**2026-11-28, correcciones de la Capa 1 pedidas en galaxy.click (para todos, sin publicar; un commit por punto):** (1) Tarjeta en el título, una vez (también para los que venían): elegir "Enviar estadísticas anónimas" antes de jugar; nada se manda hasta elegir (`ajustes.estadisticasElegidas`), con Do Not Track no se pregunta. Ojo: `GOATCOUNTER` sigue vacío, así que hoy no se manda nada de todos modos. (2) Nodo Defectos nv2 1e15 → 1e14 y nv3 1e20 → 1e19 (nv4 1e27 igual): el bot del simulador compra cada uno con ~40 Infinitos de ahorro (gana ~2,5e12 / ~2,5e17 por Infinito); tabla de 15 s nueva (fin 1.1 7,25 h, fin de capa 13,88 h, hueco 31 min), núcleo 13,74 h (el test lento bajó su piso de 14 a 13,5 h). (3) Relicario: 42 casilleros (dos de cada nivel hasta Jade+1 en los tres tipos; 84 con fuego), Disolver (dos toques; Esquirlas = un décimo de pulirla, solo con la Escarcha abierta), lleno: la nueva que completa tres se fusiona y la elección automática prioriza el tipo con dos Ámbar (y lo avisa); al cargar, la espera entra si hay lugar. (4) Infinito veloz pasa a secreto con pista (mismo id; quien lo tenía lo conserva); era el único visible que se podía perder para siempre. (5) Tiempo hasta la Compresión estable (`src/ui/eta.ts`): mínimos cuadrados en 45 s, unidad con histéresis de 5 s, "calculando…" / "¡ya casi!". Changelog en `release/itch/changelog_correcciones_capa1.md`. `npm test` 588 en verde, `test:lento` 20/20, tsc y svelte-check 0 errores, build ok; `test:capa2` con las mismas 3 fallas de antes (Inercia eterna 4:30, Presión 42,2 %, hueco 53 min). Mirado en 390×844 y 1366×768 (tarjeta del título, Relicario lleno con Disolver, contador); fps no medidos, nunca en un celular real.

**2026-11-28, Estratos (para todos, sin publicar):** el estrato elegido se nota: marco de hielo con brillo y pulso lento (naranja el 9), los demás apenas más apagados, el brillo pasa al nuevo en 0,26 s, nombre del estrato con brillo y fundido en la ficha; con Reducir destellos o ahorro, sin pulso ni transición (borde fijo). Mirado en 1366×768, 390×844 y 360×640 (estratos 1, 3, 4, 8 y 9); capturas en `capturas/estrato_foco/` (`scripts/capturas-foco.mjs`). Fps no medidos.

**2026-11-28, nodos con fuego en nv4 permanente (para todos, sin publicar; rama `julian/brasa-nivel4-permanente`):** un nodo con fuego queda en nv4 (Violeta) siempre: al fundir arranca cada vuelta en nv4 (antes solo Memoria eterna; Lecho infinito quedaba en Ámbar) y al cargar, las partidas con nodos de fuego en nivel bajo suben a nv4 sin cobrar ni devolver Cristales (`redConFuego` en `src/core/fuego.ts`, usada en `fundir` y en `deserializar`). Sin `esBeta`, como todo el fuego desde la 2.0. Tests nuevos en `tests/fuego.test.ts` (3 vueltas seguidas y migración con y sin marca). `npm test` 590 en verde, tsc/svelte-check 0 errores, build ok. Recalibrado (2026-11-29, ver `docs/capa2/ritmo_balance.md`): `por_brasa` 795 → 815, Relicario de fuego 52 → 74, Fallas profundas 100 → 170; el simulador hace los nodos de fuego en nv4, llena los estratos antes de la tienda y los dos bots reintentan los Defectos a más tardar en 1e308. Sim 19/20 (Ignición 9:58, Presión 37,9 %, hueco 51 min; falla "Cargas 5" como antes); `test:capa2` 19/20 (Ignición 10:38; fuera 3.000 K 8:50, Presión 48,1 % y hueco 55,6 min). Fixtures de `ref_capa2.py` regenerados ("pasado P" con logX 1.200: con Frío nv4 su P es 760). `npm test` 590 en verde. No mirado en el navegador.

Antes, **Versión 1.0.0**: Capa 0 + Capa 1 completas. Publicada en https://feli202.github.io/avalancha/ (rama `main`, build de 2b31992, Escarcha recalibrada). Código en `master`.

**Publicado 2026-11-28:** `main` da48dde = build de master 4bb2059 (2.0 + correcciones de la Capa 1 + brillo del estrato elegido).

**2026-11-28, pestañas de la Arena:** Cascada y Mutaciones vuelven a aparecer solo después de haberse abierto una vez (`juego.vistos`), ya no desde la primera compresión; sin emoji de candado: cerradas se ven apagadas con su ícono y el requisito en texto. Reemplaza el punto (1) de los pedidos de la 2.0.

## Hecho

- Capa 0 entera (Arena, Compresión, Mutaciones, Infinito), logros, secretos, cosméticos, sonido, accesibilidad.
- Capa 1 entera (C1–C14): Relicario, Red (25 nodos), Estratos (embudo 2D), Defectos 1–8, Escarcha, Automatización, fin de capa.
- 1.0: guardado validado con 3 respaldos, notaciones, inglés, PWA instalable, pase de partida itch → GitHub / Safari → app, aviso de versión, comunidad, rendimiento y modo ahorro, offline débil (2 h a ×0,1, sin Infinitos).
- 2026-11-25: Escarcha con Punto de ruptura (estilo Replicanti), recalibrada solo en sus números contra el ritmo de la vieja: Fatiga 9,86 · Frontera 12,98 · Inclusión 13,27 · Vidrio 13,86 · fin 14,01 h (núcleo real, 15 s). Ver `docs/capa1/escarcha.md`.
- `release/` lista para itch.io, galaxy.click, Reddit y redes (`release/CHECKLIST.md`).
- 2026-11-25: limpieza de documentación: `docs/` por sistema, SPEC, guías y maquetas a `archivo/`, skills del proyecto; tabla de la Capa 1 medida entera con la Escarcha nueva.

## Verificación al último cambio

Capa 2, revisión de pantallas y capturas de itch (2026-11-27): las 9 pantallas (Arena, Capa 2/Fundición, Motor, Red, Estratos, Escarcha, Defectos, Relicario, Automatización) en 390×844, 360×640, 1366×768 y 1920×1080, en español e inglés, con partidas reales del bot (Fundiciones 99 y 108) en el build de producción, con `scripts/capturas-capa2.mjs revisar` (Playwright + Edge: scroll de página, cajas que scrollean, textos cortados; y mirando cada captura). Ninguna pantalla scrollea la página. Arreglado: en 360×640 la placa de la Capa 2 cortaba "Descargar imagen", Discord e itch.io (ahí, sin la miniatura ni el lema); en PC la ficha de la Escarcha cortaba con "…" la Suma y la Templanza (columnas a su número, ficha 23rem, cifras 1,125rem) y en 360 el nombre "Cristalización continua nv 6"; en PC "Permeabilidad nv 35" en Estratos (ficha 22rem); en 1280×720 el Motor cortaba el último párrafo (filas más juntas con ≤ 740 px de alto). La Capa 3 (después de la Ignición) mirada en 360×640, 390×844 y 1366×768. `npm test` 579 en verde (`--maxWorkers=4`), `svelte-check` 0 errores, build sin errores. Capturas en `marketing/itch/capa2/` (`scripts/capturas-capa2.mjs itch`): 4 de PC 1920×1080 por idioma (Fundición, Motor, Horno, Red de fuego; 1280×720 a densidad 2 y llevadas a 1920×1080), 3 de celular 1080×1920 (540×960 a densidad 2) y `capa2-fundicion-720.gif` (7,5 s, 15 cuadros/s, 6,3 MB, screencast de CDP). Para las capturas la partida lleva el reparto 35/20/20/15/10 (el bot funde con todo a Pila) y la pila llena (3e7 granos). Las partidas del bot se sacaron con un test temporal (ya borrado) que guarda cada 10 Fundiciones desde `jugar2`. Nunca en un celular real; fps no medidos.

### Antes

Fase 11, auditoría (2026-11-27): `npm test` 579 en verde con `--maxWorkers=4` (nuevos: una partida beta de cada fase, 1B a 9, carga en un paso, `tests/beta.test.ts`; pasada la Ignición con Brasas totales 1e9/1e30/1e60, Vidrio 1e100000 y 1e5 Fundiciones nada da Infinity ni NaN, `tests/escalado.test.ts`). `test:capa2` igual (20/20, Ignición 9:55, Presión 39,5 %, falla solo el hueco de 34,4 min) y además guarda y carga la partida real de cada una de las 111 Fundiciones. `tsc` y `svelte-check` 0 errores, build sin errores; `test:lento` no se corrió (el núcleo no se tocó). Rendimiento del núcleo con 19 partidas reales del bot (una por vuelta, antes de fundir): 60 s de juego = 0,1–0,3 s de CPU, peor tick 3 ms, ausencia de 2 h < 1 s (escritorio). Mirado con la partida real de la vuelta 99 (3.705 K) en 1366×768 y 390×844: las 9 pantallas sin scroll, el Motor con la Densidad corregida, la ayuda de Esquirlas/s con Geoda, sin errores de consola. Panel del navegador oculto: fps y cinemáticas no se midieron; nunca en un celular real.

Fase 10: `npm test` 569 en verde con `--maxWorkers=4` (nuevos: después de fundir los estratos no se abren de a uno, `tests/horno.test.ts`; el primer Infinito de cada vuelta da los Cristales normales, `tests/fuego.test.ts`). `npm run test:capa2` (nuevo, `tests/balance_capa2.test.ts`, ~1,5 min): 20/20 hitos, Ignición 9:55, fuente más pesada 39,5 %; falla solo el hueco (34,4 min, el mismo que el simulador). Tabla de la fase 10 abajo. `test:lento` 20/20, `tsc` y `svelte-check` 0 errores, build sin errores; `sim_capa2.py --rapido` igual (20/20, Ignición 9:56; el simulador no se tocó). Mirado en 1366×768 y 390×844 con la partida beta del panel (1,5 millones de Brasas totales, ya pasada de 5.778 K): la Ignición se dispara al salir del título y del aviso de ausencia, el corte a negro, la pantalla de la Capa 3 sin scroll en los dos tamaños, la barra de 6 botones en el celular, la imagen descargable con la pila en plasma, y la cinemática con Reducir destellos. El panel del navegador estaba oculto (sin cuadros): la cinemática se miró congelándola cuadro por cuadro con la API de animaciones, no en movimiento; los fps no se midieron.

Fase 9: `npm test` 567 en verde con `--maxWorkers=4` (`tests/escalado.test.ts` contra `tests/fixtures/capa2_escalado.json` de `balance/ref_capa2.py`: freno ^0,757, Brasas con Fusión, Temperatura con Esquirla de fuego y Compresión térmica, Geoda, costos, escalado de Permeabilidad, Vidrio/s y flujo con los 4 nodos nuevos; la partida real con Cristales y Energía en 1e309, 1e1000, 1e100000 y 1e1000000 sin Infinity ni NaN; los 25 nodos se encienden y cambian algo; Fundición automática; guardado y migración desde la fase 8). `test:lento` 20/20, `tsc` y `svelte-check` 0 errores, build sin errores; `sim_capa2.py --rapido` igual (20/20, Ignición 9:56). Mirado en 1366×768 y 390×844 con la partida real marcada como beta y fuego avanzado (23 nodos, 1e452 Cristales; conserva la Energía de 1e795575 de la 1.0, que en el juego la primera Fundición reinicia: por eso los números de esa prueba son enormes): Red (Fallas, Convección, Fusión: encender), Escarcha sin scroll con Esquirla de fuego y Geoda (Geoda ×2 las Esquirlas/s), Automatización con la fila de Fundición (multiplicar ×1,223: fundió sola con su aviso), consola sin errores. Los fps no se midieron (panel del navegador sin WebGL2).

Fase 8: `npm test` 520 en verde con `--maxWorkers=4` (`tests/defectos_cargas.test.ts`: meta y regla de cada carga en los 8 Defectos, Fallas / Fallas profundas, ganar da Brasas una vez y no duplica, abandonar, fundir conserva las cargas y rehace la carga 1, recompensas ^(1 + 0,375 (n − 1)) también en la Escarcha, M_B ×1,002 y Facetas, guardado y migración desde la fase 7). `test:lento` 20/20, `tsc` y `svelte-check` 0 errores, build sin errores. `sim_capa2.py --rapido` sin cambios (20/20, Ignición 9:56). Mirado con la partida real de fin de Capa 1 marcada como beta (con Fallas, Fallas profundas y cargas de prueba) en 1366×768 y 390×844: rombos, "Carga n de 5", entrar a la carga 4 de Vacancia, ganarla y el aviso con +7 Brasas. Esa partida no está fundida, así que gana cualquier carga apenas entra: la dificultad no se probó a mano. Sin WebGL2 en el panel; los fps no se midieron.

Fase 7: `npm test` 507 en verde con `--maxWorkers=4` (`tests/escarcha_reliquias.test.ts` contra `tests/fixtures/capa2_escarcha.json` de `balance/ref_capa2.py`: g con Hielo y fuego y el freno pasado P, P, m, Esquirlas/s, costos ×3,86, espacios y efecto de las reliquias con Templado, sector Relicario y Engaste; elección automática, migración sin perder poder, inventario lleno sin trabarse, offline al 10 %, Deshielo automático también con la Arena frenada, guardado desde la fase 6), `test:lento` 20/20, `tsc` y `svelte-check` 0 errores, build sin errores; `sim_capa2.py --rapido` igual (20/20, Ignición 9:56). Mirado con la partida real de fin de Capa 1 marcada como beta en 1366×768 y 390×844: Escarcha eterna y Relicario de fuego encendidos desde la Red (la migración dejó Cauce 7·7·6 engarzadas), Infinito a mano sin pop-up, Engaste con su cuarto espacio, Automatización, Motor en etapa 4 (capturas en `capturas/capa2_fase7/`). El panel del navegador estaba oculto y sin WebGL2: la pila y las caras de las reliquias no se dibujaron (en el Motor se ocultó ese aviso para la captura); los fps no se midieron.

Fase 6: `npm test` 491 en verde con `--maxWorkers=4` (`tests/liberaciones.test.ts` contra `tests/fixtures/capa2_liberaciones.json` de `balance/ref_capa2.py`: softcap, costos de Desborde y Metamorfosis, umbrales y Densidad de Lecho, Densidad ígnea, impulso de Inercia eterna y peso de Magma; autocompradores y "Máx" pasado el tope; guardado y migración desde la fase 5), `test:lento` 20/20, `tsc` y `svelte-check` 0 errores, build sin errores. Mirado con la partida real fundida y marcada como beta: Desborde encendido desde la Red en 1366×768, el autocomprador de Cascada pasó de 30 a 36 en el juego; la palabra en 1366×768 y 390×844 (METAMORPHOSIS entra en una línea), también con Reducir destellos (capturas en `capturas/capa2_fase6/`). El panel del navegador estaba oculto: la animación de la palabra se miró congelada en cuadros sueltos, no en movimiento; los fps no se midieron.

Fase 5: `npm test` 479 en verde con `--maxWorkers=4` (con los 31 workers por defecto la máquina se quedó sin memoria; `tests/horno.test.ts` contra `tests/fixtures/capa2_horno.json` de `balance/ref_capa2.py`: mismo estado ⇒ mismo Vidrio/s, T, flujo, M_B, costos y Templado; Cristal fundido, estratos llenos, guardado y migración desde la fase 4; física del fondo en `tests/embudo.test.ts`), `test:lento` 20/20, `tsc` y `svelte-check` 0 errores, build sin errores. Mirado con la partida real fundida y marcada como beta en 1366×768 y 390×844 (Estratos con la ficha del Horno y una compra, Motor etapa 2, Red con Cristal fundido; capturas en `capturas/capa2_fase5/`). El panel del navegador estaba oculto: el worker y la animación quedaban frenados, así que la caída y el derretido se vieron en el test y en cuadros sueltos, no en movimiento; los fps no se midieron.

Fase 4: `npm test` 462 en verde (`tests/motor.test.ts`: partes, porcentajes, arrastre, 3 repartos, etapas, efectos de Pila y Red, guardado y migración desde la fase 3), `test:lento` 20/20, `tsc` y `svelte-check` 0 errores, build sin errores. Mirado con la partida real de fin de Capa 1 fundida y marcada como beta en 1366×768, 390×844 y 360×640 (Motor y Red de fuego; capturas en `capturas/capa2_fase4/`): porcentaje, ±, repartos I/II/III, manija con flechas y arrastrando; el fuego se mueve, queda quieto con ahorro y se destruye al salir. Los fps no se midieron (el panel del navegador estaba oculto).

Fase 3: `npm test` 449 en verde (`tests/fuego.test.ts`: Brasas, Temperatura y Densidad contra `balance/ref_capa2.py`, Fundición, nodos de fuego, guardado y migración desde la 1B), `test:lento` 20/20, `tsc` y `svelte-check` 0 errores, build sin errores. Mirado con la partida real de fin de Capa 1 marcada como beta en 1366×768 y 390×844: confirmación, cinemática (también con Reducir destellos), Brasas/K, llama y Encender, segunda Fundición con Memoria eterna. Los fps no se midieron (el panel del navegador estaba oculto).

Fase 1B: `npm test` en verde (`tests/beta.test.ts`), `tsc` y `svelte-check` 0 errores, mirado con la partida real en 1366×768 y 390×844 (código inválido, válido, aviso, entrar con marca y respaldo, pantalla en la beta, volver desde Ajustes). Primero se hizo con Google Apps Script (0eb9ee5); no se pudo abrir Apps Script en la cuenta y se pasó a códigos sin servidor.

Fase 1A: `npm test` 419 en verde (`tests/tope.test.ts` con la partida real), `test:lento` 20/20, `tsc` y `svelte-check` 0 errores, mirado en 1366×768 y 390×844 con la partida real.

Antes: `npm test` 404 en verde, `npm run test:lento` 20/20 (pesos de log V con la Escarcha a mitad de su ciclo), `tsc` 0 errores, build sin errores. `python balance/sim.py` igual (atento 208 min, 17 compresiones); `sim_capa1.py --robustez`: fin de la capa 14,03 / 15,64 / 22,21 h (15 s / 60 s / 5 min).

## Falta

- Subir la 1.0 a itch.io, galaxy.click y redes a mano (`release/CHECKLIST.md`); textos de galaxy y Reddit del usuario; tráiler a YouTube.
- Crear la cuenta de GoatCounter y pegar el código en `src/comunidad.ts` (`GOATCOUNTER`).
- Revisión de un nativo de `marketing/textos_en_dudas.md`.
- Tráiler horizontal (línea de tiempo `h` escrita sin probar en `marketing/trailer/`).
- Capa 2 (ganchos en `docs/capa1/bucle_y_balance.md`).

## Capa 2 (Fuego, en beta)

Spec en `docs/capa2/`. Orden de fases:

- [x] 0 preparación (spec partida en `docs/capa2/`, diseño original en `archivo/DISENO_CAPA2.md`, reglas en CLAUDE.md)
- [x] 1A bloquear Capa 1 (2026-11-25): tope de Cristales en 1e308 (`topeCristales`) y migración al cargar con respaldo `COPIA_TOPE`, para todos. Ver `docs/capa2/migracion.md`. Falta probar en un celular real.
- [x] 1B puerta de la beta (2026-11-26): botón "Jugar beta" en la pantalla de la Capa 2, tarjeta con código (verificado en el juego contra hashes, sin servidor) y pedido por mail o Discord, marca `beta` en la partida con respaldo "Antes de la beta" y vuelta en Ajustes, `esBeta`, privacidad. 100 códigos en `privado/codigos_beta.txt` (fuera de git; más con `python scripts/codigos_beta.py N`). Ver `docs/capa2/beta.md`.
- [x] 2 simulador (2026-11-26): `balance/sim_capa2.py` (importa `sim_capa1`, arranca de la partida real migrada, funde a las 0:00) y `balance/tune_capa2.py`; constantes calibradas en `balance/config_capa2.json` y en `docs/capa2/`. Tabla abajo.
- [x] 3 Fundición (2026-11-26, solo en la beta): Fundición con su cinemática y confirmación, Brasas y Temperatura (sumada a la Densidad) arriba, quinto nivel de fuego en el panel de la Red (funcionan Memoria eterna, Lecho infinito y Resonancia; el resto "próximamente"), `estado.fuego` en el guardado. Ver `docs/capa2/fundicion.md`, `red_fuego.md`, `temperatura_motor.md`.
- [x] 4 Motor y Red de fuego (2026-11-26, solo en la beta): pantalla del Motor de Brasas en la barra de capas (iris en etapa 1, las demás preparadas), reparto del calor (arrastrando o con porcentajes, 3 repartos guardados) con los sectores Pila y Red funcionando, nodos de fuego con lava y conexiones de brasa en la Red, la llama del panel con "Ahora / Con fuego" y precio. Ver `docs/capa2/temperatura_motor.md` y `red_fuego.md`.
- [x] 5 Horno (2026-11-26, solo en la beta): El Horno enciende el estrato 9 (Vidrio/s de config, permanente), las 5 mejoras con Vidrio (Temperatura del Horno, Tiro, Crisol, Calor latente, Templado), Cristal fundido (10 s de Vidrio por Infinito), Motor etapa 2 (Vidrio y sector Estratos), el fondo del embudo naranja con la arena que se derrite en gotas de vidrio. Se adelantó "estratos llenos" de la fase 9 (sin eso el Horno no da nada). Ver `docs/capa2/horno.md`.
- [x] 6 liberaciones (2026-11-26, solo en la beta): softcap común (`nivelLiberado`/`extraLiberado`), Desborde y Metamorfosis (Cascada y Mutaciones sin máximo, también con los autocompradores y el "Máx"), Densidad ígnea, Inercia eterna (reloj `fuego.vuelta` en el guardado) y Magma; la palabra LECHO / DESBORDE / METAMORFOSIS / ETERNA al encenderlas (`Palabra.svelte`, respeta Reducir destellos). Lecho queda con su escalado propio. Ver `docs/capa2/liberaciones.md`.
- [x] 7 Escarcha eterna y Relicario (2026-11-26, solo en la beta): la Escarcha no se rompe, sigue creciendo (más lento pasada la Templanza, también en la Arena frenada y offline al 10 %) y da Esquirlas/s; sus mejoras pasan a Cristalización continua, Fulgor y Templanza (permanentes, paso ×3,86); Hielo y fuego; Deshielo automático (interruptor "Mejoras de la Escarcha"); Relicario de fuego (inventario ×2, una de cada tipo por Infinito, fusión y engarce solos, sin pop-up, migración al encenderlo y al cargar); Engaste de lava; Motor etapas 3 y 4 con los sectores Escarcha y Relicario. Ver `docs/capa2/escarcha_reliquias.md`.
- [x] 8 Defectos con 5 cargas (2026-11-26, solo en la beta): cargas 2–5 de los 8 Defectos con regla más fuerte y meta + k (n − 1), Fallas / Fallas profundas las abren, Brasas una sola vez y M_B ×1,002 por carga, recompensa ^(1 + 0,375 (n − 1)), Facetas de fuego, 5 rombos por Defecto en la pantalla, `fuego.cargas` en el guardado. Ver `docs/capa2/defectos_cargas.md`.
- [x] 9 Fusión y escalado (2026-11-26, solo en la beta): Fusión del Infinito levanta el tope en `topeCristales` (freno ^0,757, las Brasas escalan) y Fusión ×1,387 el exponente; auditoría de Cristales y Energía pasados 1e308 (todo Decimal/log10; al cargar, el fuego se lee antes de topar); Permeabilidad ×(1 + 0,3 F) con softcap; Esquirla de fuego y Geoda con Esquirlas (pantalla de la Escarcha); Convección, Sedimento fundido, Abismo ardiente, Eco del Horno y Compresión térmica: funcionan los 25, sin "próximamente"; Fundición automática en Automatización (con Memoria eterna, arranca apagada; "apenas llegás" o "multiplicar mis Brasas ×N" con Fusión). Ver `docs/capa2/escalado_ignicion.md`.
- [x] 10 Ignición (2026-11-27, solo en la beta): a 5.778 K (`ignicion` en `fuego.ts`) la cinemática de plasma (`Pila.svelte`: el Horno blanco, la pila iluminada desde adentro, granos en cruz y un instante en diagonal, el rombo que se curva en círculo, π un segundo), corte a negro "Capa 3 · Próximamente" (`App.svelte`), una vez por partida (`vistos.capa3`); pantalla del resumen como la de la Capa 1 (tiempo, Fundiciones, Temperatura máxima, Vidrio, imagen descargable con la pila en plasma, Discord e itch.io) y la silueta de la Capa 3 (un círculo) en la barra de capas. `tests/balance_capa2.test.ts` (`npm run test:capa2`): el bot de `sim_capa2.py` en el núcleo real. Arreglos: después de fundir, los estratos ya no se pueden abrir de a uno (`puedeAbrir`), los abre llenos el tick; el primer Infinito de cada vuelta da los Cristales normales (`primer_infinito` solo para el primero de la partida). Ver `docs/capa2/escalado_ignicion.md`.
- [ ] 11 auditoría y publicación (2.0 armada, ver Estado): auditoría hecha (2026-11-27), sin fallas graves. Arreglado: la ayuda de Esquirlas/s no contaba Geoda (en la partida del bot, ×128 de diferencia); el Motor mostraba la Densidad de la Temperatura sin Densidad ígnea (3,39 en lugar de 5,09); la tabla de la primera Fundición decía que solo las Brasas, la Temperatura y los nodos son para siempre; la Escarcha eterna y la ficha del Horno se anunciaban sin parar en lectores de pantalla; números de balance escritos en los textos (5,33, 103,7, ×1,01, ×2, 17, 300 K) ahora salen de config; en inglés "charges" → "tiers" y "melting" → "Smelting". Falta: publicar (con OK).

### Fase 2: tabla calibrada (`python balance/sim_capa2.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s)

| Hito | Objetivo | Sim |
|---|---|---|
| Primera Fundición / Memoria eterna | 0:00 / 0:00–1:00 | 0:00 / 0:13 |
| Fin de la primera vuelta | ~1:00 | 1:10 |
| Lecho / DESBORDE | 1:00–2:00 / ~1:30 | 1:11 / 1:45 |
| El Horno (Motor etapa 2) / METAMORFOSIS | 2:00–2:30 / ~2:30 | 2:14 / 2:39 |
| Fallas / Escarcha eterna / INERCIA ETERNA | ~3:30 / ~4:00 / ~4:00 | 3:22 / 3:52 / 4:11 |
| Fusión del Infinito / Relicario de fuego | ~5:00 / ~6:30 | 5:26 / 6:30 |
| Fallas profundas / 3.000 K | ~8:00 | 8:05 / 8:28 |
| Vueltas ≤ 5 min / Abismo / Fusión / cargas 5 | 9:00–11:00 | 9:33 / 9:43 / 9:48 / 9:56 |
| **Ignición** | 10–12 h | **9:56** |

20/20 hitos en rango (±30 min). Fuente más pesada 40,3 % (Presión, ~3:58) y hueco máximo 34,8 min (primera vuelta): las dos reglas quedan apenas fuera. Revisando cada 60 s: 13/20.

Cambios de diseño aplicados (con OK): Brasas = M_B × (log10 C / 308)^5,2 con freno de Cristales pasado el tope (^0,757); Esquirlas eternas (logX/103,7)²; escalado solo sobre Permeabilidad. Además: Templanza = Umbral (no hay Aguante en la 1.0), carga 1 se rehace en cada vuelta, estratos llenos con s_8 = 291, orden de nodos según la tabla. Ver `docs/capa2/ritmo_balance.md`.

### Fase 10: test de balance de punta a punta (tabla final)

`npm run test:capa2` (`tests/balance_capa2.test.ts`, ~1,5 min): el bot de `sim_capa2.py` (mismas decisiones: cargas, reparto del Motor, compras de fuego, cuándo fundir) jugando con el núcleo real desde la partida real de fin de Capa 1, revisando cada 15 s.

| Hito | Objetivo | Sim | Núcleo |
|---|---|---|---|
| Primera Fundición | 0:00 | 0:00 | 0:00 |
| Memoria eterna | 0:00–1:00 | 0:13 | 0:11 |
| Fin de la primera vuelta | ~1:00 | 1:10 | 1:01 |
| Lecho infinito | 1:00–2:00 | 1:11 | 1:02 |
| DESBORDE | ~1:30 | 1:45 | 1:38 |
| El Horno (Motor etapa 2) | 1:00–2:00 / ~2:30 | 2:14 | 2:08 |
| METAMORFOSIS | ~2:30 | 2:39 | 2:35 |
| Fallas | ~3:30 | 3:22 | 3:26 |
| Escarcha eterna | ~4:00 | 3:52 | 4:03 |
| INERCIA ETERNA | ~4:00 | 4:11 | 4:23 |
| Fusión del Infinito | ~5:00 | 5:26 | 5:27 |
| Relicario de fuego | ~6:30 | 6:30 | 6:25 |
| Fallas profundas | ~8:00 | 8:05 | 8:05 |
| 3.000 K | ~8:00 | 8:28 | 8:29 |
| Vueltas ≤ 5 min | 9:00–11:00 | 9:33 | 9:34 |
| Abismo ardiente | 9:00–11:00 | 9:43 | 9:43 |
| Fusión (Ruptura II) | 9:00–11:00 | 9:48 | 9:46 |
| Cargas 5 de los 8 Defectos | 9:00–11:00 | 9:56 | 9:51 |
| **Ignición** | 10–12 h | **9:56** | **9:55** |
| En rango (±30 min) | | 20/20 | 20/20 |
| Fuente más pesada (≤ 40 %) | | Presión 40,3 % | Presión 39,5 % (vuelta 91) |
| Hueco máximo (< 30 min) | | **34,8 min** (0:20) | **34,4 min** (1:02) |

Vueltas 2.ª a 4.ª en el núcleo: 36, 30, 27 min; ninguna de más de 20 min después de la 5.ª; 111 Fundiciones. Falla solo el hueco (en negrita), en el simulador y en el núcleo: es de números y no se tocó. En el núcleo cae en la 2.ª vuelta: Lecho infinito a la 1:02 y la Fundición siguiente.

- Diferencias que había con el simulador (de lógica, no de números), las dos arregladas en el núcleo: (1) **estratos llenos**: solo se llenan si no están los 8 abiertos; el bot compraba el nodo Estratos y las 8 aperturas en la misma pasada, antes del tick, y quedaban sin llenar toda la vuelta (vueltas de 40–80 min). Ahora desde la primera Fundición `puedeAbrir` es falso (para un humano no cambia nada: el tick los llenaba antes de que pudiera tocar "Abrir"). (2) **primer Infinito de cada vuelta**: al fundir los Infinitos vuelven a 0 y el juego daba `primer_infinito` = 1 Cristal; el simulador, con el que está calibrada la capa, da los normales (2). Con 1, el nodo Estratos llegaba un Infinito más tarde en cada vuelta: 14/20 e Ignición a las 11:03. Ahora `primer_infinito` es solo el primer Infinito de la partida (sin Fundiciones).

## Problemas conocidos

- Capa 2 (revisión de pantallas): en el celular los nombres de los nodos de la Red (texto del SVG) son muy chicos; se leen en la ficha al tocar el nodo. Con la pila vacía (justo después de un Infinito) la miniatura del resumen de la Capa 2 y de la Capa 3 sale vacía (ya anotado en la fase 10).

- Capa 2 (fase 11, bajos, sin tocar): "Máx" y los autocompradores compran de a un nivel; con un salto artificial de Energía (1e2000 contra precios viejos) un tick tarda 1–3 s, en partidas reales nunca pasó de 3 ms. El campo "×N" de la Fundición automática acepta "Infinity": el juego lo descarta en el cuadro siguiente con un error en consola. Las siluetas de la Capa 2 y la Capa 3 en la barra laten sobre un SVG con filtro (repintan siempre en escritorio; en el celular el modo ahorro las frena). El diálogo de Fundir no devuelve el foco al botón.

- Capa 2 (fase 10): `test:capa2` falla solo el hueco máximo (34,4 min en la 2.ª vuelta; el simulador, 34,8 en la 1.ª): es de números, igual que antes. La foto del resumen: si la pila está vacía usa la última instantánea buena (32×32); recargando la página justo en esa pantalla, antes de que haya una, sale la pila vacía.

- Capa 2 (fase 9): la Fundición automática no tiene la espera del bot (30 min por un nodo pagable, 5 min como mucho con Fusión): funde por su regla y listo. Esquirla de fuego y Geoda no tienen autocomprador. En la pantalla de la Escarcha en escritorio bajo (≤ 800 px), con las compras de fuego se oculta la caja de factores del Crecimiento (queda en la ayuda del Espesor, como en el celular).

- Capa 2 (fase 8): en el simulador la carga 2 de Vacancia y Macla llega 2:10 h después de Fallas y la de Impureza 3:00 h después (Dislocación +0:12; los Defectos 5–8, entre +0:06 y +0:13 de Fallas profundas). Con k lineal no se puede adelantar la carga 2 sin abaratar también la 5. En la ficha de una carga 2–5 el requisito sigue mostrando el de la carga 1.

- Capa 2 (fase 7): una vuelta que tenga mejoras de la Escarcha altas al encender la Escarcha eterna queda con precios ≥ 1e14 contra ~1e4 Esquirlas/s (con el paso ×3,86 de la spec; en el simulador arranca de 0/0/0). Geoda (Esquirlas/s ×2) ya está (fase 9). "Cómo funciona" sigue explicando la Escarcha de la Capa 1. En 390×844 la cifra grande de Cristales pisa el rótulo "Energía · Arena" cuando la Energía tiene muchos dígitos (ya pasaba en la fase 5).
- Capa 2 (fase 3): el primer Infinito de cada vuelta repite la cinemática del primero si no está Memoria eterna. (La barra de capas ya no se esconde después de fundir: queda con el Motor.) La Temperatura de 600 Brasas es 2.584 K (el doc decía ~3.000 contando fuentes que todavía no existen).
- Capa 2 (simulador): la fuente más pesada llega a 40,3 % y hay un hueco de 34,8 min en la primera vuelta (0:20–0:55, entre Esquirla nv1 y nv2); la calibración es sensible (redondear un parámetro corre hitos de a decenas de minutos); entre las 4:00 y la Fusión las vueltas duran 1,5–2 min (sin Fusión cada Fundición da M_B Brasas, conviene fundir seguido); las últimas cargas 5 terminan justo con la Ignición; revisando cada 60 s entran 13/20.

- El fin de la capa queda ~0,9 h antes que con la Escarcha vieja (14,0 h contra 14,9) y pegado a Vidrio; tocando solo la Escarcha no se separan (ver `docs/capa1/escarcha.md`).
- Nunca probado en celulares reales (iPhone/Android: instalación, notch, temperatura, batería, fps).
- itch.io real: no confirmado si su iframe deja abrir la ventana del pase (si no, sale el paso a mano).
- Con Engarces nv4, el aviso juntado del Infinito automático cuenta las dos reliquias como del último tipo (shortcut comentado).
- En 360×640: rótulos de estratos cerrados se pisan un poco; fichas de Escarcha y Defectos scrollean adentro.
- En escritorio hay botones de menos de 44 px (cuadros de la Red, campos de Automatización): aceptado con mouse.
- La nota de la reliquia automática tapa un momento el sismógrafo en el celular.
- Logro Témpano: con Deshielo prendido no se puede (hay que apagarlo).
- Feedback de jugadores: anotarlo acá.
