# Graph Report - dazzling-turing-3b5dd4  (2026-12-23)

## Corpus Check
- 356 files · ~379,725 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 5, .bin 1)

## Summary
- 3491 nodes · 10061 edges · 165 communities (150 shown, 15 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 363 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6cb7f65b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Defectos.svelte
- guardado.ts
- pase.test.ts
- guardado.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- capa2/defectos.ts
- Opciones.svelte
- core/index.ts
- juego.svelte.ts
- strings/index.ts
- Red.svelte
- Instalar.svelte
- sonido.ts
- capa3/fuego.ts
- Estratos.svelte
- PilaVisual
- guias_capa3.test.ts
- play
- Relicario.svelte
- package.json
- Capas.svelte
- Automatizacion.svelte
- miniPilas.ts
- Tienda.svelte
- Prompts 2 a 11
- Escarcha.svelte
- snapshots.mjs
- serializar
- balance_capa3.test.ts
- estratosLienzo.ts
- App.svelte
- Estadisticas.svelte
- Fuego
- ComoFunciona.svelte
- EstratosLienzo
- CFG
- hitos_autocompradores.md
- ayudaCapas.ts
- Lienzo
- Pila.svelte
- json
- compresion.md
- red.ts
- banda
- deserializar
- motorPagina.ts
- automatizacion.test.ts
- optica.test.ts
- desglose.ts
- RelicarioResumen.svelte
- probe.py
- bifurcaciones.ts
- tick
- pase.test.ts
- capturas-capa2.mjs
- TIPOS
- Capa 1 · Interfaz de la Arena
- tope.ts
- abiertos
- historial.ts
- capturas-itch.mjs
- Capas.svelte
- PopComunidad.svelte
- capturas-motor.mjs
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- lienzo.ts
- sim_capa2.py
- arquitectura.md
- pila.worker.ts
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- relicario.ts
- compilerOptions
- relicario.test.ts
- capturas-temple.mjs
- medir-destellos.mjs
- redCaras.ts
- Player
- MiniPila.svelte
- ref_node_fs
- capturas-defectos.mjs
- capturas-estratos.mjs
- capturas-motor-ficha.mjs
- capturas-parche.mjs
- Arena
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- medir-estratos.mjs
- medir-capa3.mjs
- ayuda
- estadoInicial
- seleccion.test.ts
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- hitos_fundicion.test.ts
- capturas-visual.mjs
- cursores.mjs
- Opciones.svelte
- capturas-ios-app.mjs
- partida50.mjs
- estratos.ts
- anillo3.test.ts
- formato
- apretarNodo
- arco
- Jugador
- motor.test.ts
- Capa 2 · Bucle, producción y balance
- rafaga.test.ts
- Avalancha — novedades
- Pila
- ref_estratos.py
- fuego.test.ts
- esBeta
- fraccionAngulo
- textos-2.0.py
- pila.md
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- Capa 2 · Relicario de Cristal
- Índice de la documentación
- Temperatura, Motor de Brasas y reparto del calor
- capa2/config.ts
- migraciones.test.ts
- Ritmo, balance e implementación
- Capa 2 · Estratos
- Balance
- Entrada y Colapso
- Escalado e Ignición
- Pulido · Calor de la pila, dos temperaturas y Temple
- sectores.ts
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- Ritmo, balance e implementación
- La Red de fuego
- Capa 2 · Defectos
- Pulido · Bifurcaciones fuego o hielo
- comprobar.sh
- miniPila
- Colaborar en Avalancha
- Pulido · El mapa: cómo se entrelaza todo
- Pulido · Ritmo nuevo (10–12 h activas)
- Supernova, estética y puente a la Capa 5
- cristal.ts
- El Vacío y π
- Logros que son progresión (todas las capas)
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- README.md
- nebulosa_constelacion.md
- espacio_tiempo.md
- Capa 2 · Interfaz de Cristalización
- Capa 2 · Red
- El Horno y el Vidrio
- planetas.md

## God Nodes (most connected - your core abstractions)
1. `estadoInicial()` - 105 edges
2. `State` - 100 edges
3. `tick()` - 85 edges
4. `deserializar()` - 80 edges
5. `vitest` - 77 edges
6. `break_infinity.js` - 70 edges
7. `jugar2()` - 70 edges
8. `formato()` - 68 edges
9. `txt` - 56 edges
10. `CFG1` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Qué es` --references--> `finCapa2()`  [INFERRED]
  docs/capa2/bucle_y_balance.md → src/capas/capa2/infinito.ts
- `Cómo se ve` --references--> `compraGrande()`  [INFERRED]
  docs/capa2/red.md → src/capas/capa2/red.ts

## Import Cycles
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 2-file cycle: `src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa2/estratos.ts`
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/relicario.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/relicario.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 5-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`

## Communities (165 total, 15 thin omitted)

### Community 0 - "Defectos.svelte"
Cohesion: 0.08
Nodes (39): cargaHecha(), cargasAbiertas(), falta(), puedeEntrar(), volverCon(), entrarDefecto(), cfgRq(), COLOR (+31 more)

### Community 1 - "guardado.ts"
Cohesion: 0.12
Nodes (19): Almacen, cargar(), CLAVE, COPIA_CADA_MS, COPIA_TOPE, COPIAS, dec(), exportar() (+11 more)

### Community 2 - "pase.test.ts"
Cohesion: 0.12
Nodes (24): Puerta de la beta (fase 1B), BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo(), leerAntesDeBeta(), normalizarCodigo() (+16 more)

### Community 3 - "guardado.ts"
Cohesion: 0.19
Nodes (13): esBifurcacion(), brasasEsquirlaFuego(), tVieja(), campoInvalido(), Plano, deDec(), ent(), pos() (+5 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (52): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+44 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (43): ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar(), comprar_esquirlas() (+35 more)

### Community 7 - "capa2/defectos.ts"
Cohesion: 0.09
Nodes (49): costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva(), energiaPorGrano(), Exp, expCascada (+41 more)

### Community 8 - "Opciones.svelte"
Cohesion: 0.05
Nodes (51): brillo, { lista }, ESCENAS, paletaBase(), capasAyuda(), GRANOS, { id }, activa (+43 more)

### Community 9 - "core/index.ts"
Cohesion: 0.09
Nodes (24): break_infinity.js, vitest, CFG1, Config1, Curva, MUTACIONES, MutId, INFINITO (+16 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.05
Nodes (61): Guías, Cómo quedó la Ignición (fase 10, solo en la beta), enInfinito(), MarcaBeta, instantanea(), avisoActivo(), uiMs(), a (+53 more)

### Community 11 - "strings/index.ts"
Cohesion: 0.05
Nodes (40): MARCAS, max, s, teq, lista, hayTermo, prox, s (+32 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (53): aDibujo(), ancho, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca, caja (+45 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.05
Nodes (46): enApp(), enIframe, EventoInstalar, instalar, leer(), marcarOfrecida(), pedirInstalacion(), Plataforma (+38 more)

### Community 14 - "sonido.ts"
Cohesion: 0.05
Nodes (64): Capa 1 · Compresión e Infinito, Compresión, Infinito, RITMO_MAX, tomar(), BRILLO, C, canvas1080() (+56 more)

### Community 15 - "capa3/fuego.ts"
Cohesion: 0.07
Nodes (57): Cómo quedó el Escalado (fase 9, solo en la beta), En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), Fase 9 (beta), tipRefrigerante(), ABRE, avanzarVuelta() (+49 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.07
Nodes (38): efectoCompra(), tipCompra(), abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno (+30 more)

### Community 18 - "guias_capa3.test.ts"
Cohesion: 0.10
Nodes (15): POR_MEMORIA, en, es, MecTxt, N, NodoTxt, Entrada, MECANICAS (+7 more)

### Community 19 - "play"
Cohesion: 0.14
Nodes (8): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog()

### Community 20 - "Relicario.svelte"
Cohesion: 0.07
Nodes (32): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+24 more)

### Community 21 - "package.json"
Cohesion: 0.06
Nodes (37): dependencies, break_infinity.js@^2.2.0, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1, typescript@^7.0.2 (+29 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.07
Nodes (30): Cómo quedó (fase 3, solo en la beta), La Fundición, alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar (+22 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (31): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), Hito, AUTOS_BETA, Cantidad, COMPRAS_AUTO, EN_ORDEN (+23 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.09
Nodes (30): ALTO, ANCHO, anillos(), azar(), cache, circulo(), cola, dibujar() (+22 more)

### Community 25 - "Tienda.svelte"
Cohesion: 0.09
Nodes (53): Cómo quedó (fase 6, beta), congelada(), limiteCascada(), limiteMutacion(), maxCascada(), maxMutacion(), abierta(), automatica() (+45 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.06
Nodes (65): enfriandoEf(), brilloEscarcha(), costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), escarchaEterna(), esquirlasAlRomper() (+57 more)

### Community 28 - "snapshots.mjs"
Cohesion: 0.13
Nodes (12): adentro, bin, fotos, granos, pila, radio, TAMANOS, CENTRO (+4 more)

### Community 29 - "serializar"
Cohesion: 0.19
Nodes (12): serializar(), recargar(), enTope(), fundida(), ida(), fnv(), huella(), nodo (+4 more)

### Community 30 - "balance_capa3.test.ts"
Cohesion: 0.13
Nodes (24): precioLog10(), comprarFuego(), costoHornoLog10(), costoRefrigeranteLog10(), ignicion(), ponerReparto(), precioFuego(), puedeComprarFuego() (+16 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (25): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+17 more)

### Community 32 - "App.svelte"
Cohesion: 0.08
Nodes (24): accion(), alInf, alta, arrastre, comp, conFundir, def, entrando (+16 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (31): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+23 more)

### Community 36 - "ComoFunciona.svelte"
Cohesion: 0.08
Nodes (31): En el juego (fase 8, 2026-11-26, solo en la beta), baseAnillo(), colorSX(), completo(), cristalesVidrioLog10(), hitoColor(), recExp(), factoresRuptura() (+23 more)

### Community 37 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 38 - "CFG"
Cohesion: 0.21
Nodes (8): capicua(), contadoresVacios(), monocromo(), num(), transicion(), Vigia, volviste(), vigia()

### Community 39 - "hitos_autocompradores.md"
Cohesion: 0.13
Nodes (10): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Escarcha eterna (Frío con fuego), Fase 11 (auditoría), Antes de empezar: migración de partidas, Pulido · Defectos con giro, Pulido · Limpieza, Pulido · El Motor: la página de la capa (+2 more)

### Community 40 - "ayudaCapas.ts"
Cohesion: 0.09
Nodes (24): Iconos y paneles, CARGAS, DEFECTOS_11, HITOS, HITOS_HECHOS, LISTA_HITOS, proximoHito(), desde (+16 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.05
Nodes (52): Puñado, bajar(), cajaAlto, cajaAncho, colorLluvia, comp, dedos, dibujarMarco() (+44 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (17): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+9 more)

### Community 44 - "compresion.md"
Cohesion: 0.21
Nodes (4): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla, Progreso fuera de línea (las dos capas)

### Community 45 - "red.ts"
Cohesion: 0.18
Nodes (22): 2026-11-30, bajoHielo(), comprar(), oculto(), pulso(), vistas, abierto(), ABRE_RED (+14 more)

### Community 46 - "banda"
Cohesion: 0.24
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 47 - "deserializar"
Cohesion: 0.16
Nodes (14): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), Antes del 2026-11-30, redConFuego(), completar() (+6 more)

### Community 48 - "motorPagina.ts"
Cohesion: 0.09
Nodes (39): En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Implementado (fase 8, 2026-12-01), En el juego (2026-12-01), Estado (2026-12-02), cicloCargas(), opticaCargas(), calentar() (+31 more)

### Community 49 - "automatizacion.test.ts"
Cohesion: 0.25
Nodes (7): Automat, AUTOS, conAuto(), conRed(), disparo(), rico, soloMemoria

### Community 50 - "optica.test.ts"
Cohesion: 0.10
Nodes (28): cristalesPorSegundo(), hitoCristales(), estadoPieza(), CFG3, Config3, SECTORES, flujo(), Freno (+20 more)

### Community 51 - "desglose.ts"
Cohesion: 0.11
Nodes (53): Las liberaciones (se abren en momentos distintos), Cómo quedó (fase 3, beta), ultimaCompresion(), umbralLog10(), anillos(), cascadaC(), cascadaEf(), caudal() (+45 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.09
Nodes (26): grado(), totales, color(), COLORES, filas, grado(), guardadas, huecos (+18 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.ts"
Cohesion: 0.14
Nodes (23): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada() (+15 more)

### Community 55 - "tick"
Cohesion: 0.09
Nodes (53): Automatización (de todo el juego), Panel, Qué se desbloquea, autoActivo(), autoDisponible(), comprimir(), encenderTodo(), puedeComprimir() (+45 more)

### Community 56 - "pase.test.ts"
Cohesion: 0.18
Nodes (15): aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv(), LARGO_MAX_URL (+7 more)

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.24
Nodes (8): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws

### Community 58 - "TIPOS"
Cohesion: 0.25
Nodes (9): migrarRelicario(), MODOS, TIPOS, Pieza, leerRelicario(), ent(), foto(), leer() (+1 more)

### Community 59 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.14
Nodes (12): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Inicio, Logros, Revelado progresivo (`revelado` en config), Tienda, Accesibilidad (+4 more)

### Community 60 - "tope.ts"
Cohesion: 0.26
Nodes (12): Cómo quedó (fase 1A, para todos, sin la marca de beta), MejoraEstrato, topeCristales(), costoRed(), cristalesDe(), conEst(), Est, gastado() (+4 more)

### Community 61 - "abiertos"
Cohesion: 0.50
Nodes (8): abiertos(), actual(), agarrar(), arrastrar(), guardar(), pasoPct(), ponerPct(), teclaBorde()

### Community 62 - "historial.ts"
Cohesion: 0.26
Nodes (12): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+4 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "Capas.svelte"
Cohesion: 0.05
Nodes (42): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), svelte, finCapa2() (+34 more)

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.26
Nodes (13): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+5 more)

### Community 66 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "lienzo.ts"
Cohesion: 0.18
Nodes (12): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, ALTURA_DE_COLOR, brillo() (+4 more)

### Community 70 - "sim_capa2.py"
Cohesion: 0.08
Nodes (19): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), l10(), pick_relic() (+11 more)

### Community 71 - "arquitectura.md"
Cohesion: 0.13
Nodes (11): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas (+3 more)

### Community 72 - "pila.worker.ts"
Cohesion: 0.15
Nodes (11): Grilla, GRILLA_INICIAL, GrillaId, grillaPorId(), GRILLAS, fotos, libres, Pedido (+3 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.16
Nodes (10): TIPOS, cdp(), edge, errores, espera(), ev(), medir(), [modo, origen, archivo, out = '.', ahorro = 'normal'] (+2 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "relicario.ts"
Cohesion: 0.20
Nodes (21): Cómo quedó (fase 7, beta), ambar(), casilleros(), elegirSola(), encenderFuego(), fuegoRelX(), fusionAutomatica(), inventarioLleno() (+13 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 78 - "relicario.test.ts"
Cohesion: 0.14
Nodes (21): Fusión, Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), acomodar(), conFoto(), conRel(), devolverPulido(), elegir() (+13 more)

### Community 79 - "capturas-temple.mjs"
Cohesion: 0.18
Nodes (12): cdp(), edge, errores, ev(), foto(), fps(), pend, perfil (+4 more)

### Community 80 - "medir-destellos.mjs"
Cohesion: 0.15
Nodes (12): cdp(), cuadros, edge, errores, ESCENARIOS, ev(), pend, perfil (+4 more)

### Community 81 - "redCaras.ts"
Cohesion: 0.25
Nodes (14): brasas, ramas, vecinos(), cache, cara(), EMBLEMA, fuera(), h() (+6 more)

### Community 83 - "MiniPila.svelte"
Cohesion: 0.19
Nodes (15): COLOR_CSS, activas, caidos, clic(), cola, derrumbar(), derrumbes, encolar() (+7 more)

### Community 84 - "ref_node_fs"
Cohesion: 0.11
Nodes (13): abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS, clips(), cdp(), edge (+5 more)

### Community 85 - "capturas-defectos.mjs"
Cohesion: 0.20
Nodes (12): cdp(), DEFECTOS, edge, entrar(), errores, ev(), foto(), modulo() (+4 more)

### Community 86 - "capturas-estratos.mjs"
Cohesion: 0.19
Nodes (11): alto(), altos, cdp(), edge, errores, ev(), foto(), pend (+3 more)

### Community 87 - "capturas-motor-ficha.mjs"
Cohesion: 0.22
Nodes (12): cdp(), centro(), edge, errores, espera(), ev(), foto(), mirar() (+4 more)

### Community 88 - "capturas-parche.mjs"
Cohesion: 0.19
Nodes (11): cdp(), edge, errores, ev(), foto(), medidas(), pend, scroll() (+3 more)

### Community 89 - "Arena"
Cohesion: 0.19
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 90 - "mantener.test.ts"
Cohesion: 0.18
Nodes (11): DOBLE_MS, espera(), mantener(), cortar(), down(), move(), paso(), PASO_MIN_MS (+3 more)

### Community 91 - "capturas-foco.mjs"
Cohesion: 0.21
Nodes (10): cdp(), edge, errores, ev(), foto(), paso(), pend, scroll() (+2 more)

### Community 92 - "capturas-pwa.mjs"
Cohesion: 0.19
Nodes (10): [app, itch, out], cdp(), conectar(), edge, errores, marcos, nuevas, pagina() (+2 more)

### Community 93 - "capturas-rafaga.mjs"
Cohesion: 0.19
Nodes (10): cdp(), edge, errores, estado(), ev(), foto(), pend, t0 (+2 more)

### Community 94 - "capturas-seleccion.mjs"
Cohesion: 0.21
Nodes (10): cdp(), edge, errores, ev(), foto(), paso(), pend, scroll() (+2 more)

### Community 95 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 98 - "estadoInicial"
Cohesion: 0.07
Nodes (32): Capa, CAPAS, Clave, NUCLEO, Clave, conservadas(), permanentes(), Prestigio (+24 more)

### Community 99 - "seleccion.test.ts"
Cohesion: 0.29
Nodes (4): gota(), mezcla(), SALTO_MS, Seleccion

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.18
Nodes (11): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+3 more)

### Community 101 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "hitos_fundicion.test.ts"
Cohesion: 0.25
Nodes (6): NIVEL_MAX_RED, NODOS, con(), i0, MARCA, real()

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.10
Nodes (17): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+9 more)

### Community 106 - "Opciones.svelte"
Cohesion: 0.05
Nodes (45): escucharInstalacion(), REDES, anotar(), errores, escucharErrores(), borrarPartida(), reemplazarPartida(), volverDeLaBeta() (+37 more)

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.20
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "estratos.ts"
Cohesion: 0.14
Nodes (31): deshielo(), abrirEstrato(), abrirLlenos(), costoAbrir(), costoAbrirLog10(), costoMejora(), costoMejoraLog10(), crecerEstratos() (+23 more)

### Community 110 - "anillo3.test.ts"
Cohesion: 0.27
Nodes (10): disolverSel(), pulirSel(), costoPulido(), costoPulidoLog10(), disolver(), esquirlasDisolver(), pieza(), puedePulir() (+2 more)

### Community 111 - "formato"
Cohesion: 0.08
Nodes (35): esq(), requisitoSector(), Moneda, Via, corre(), cuanto(), monedas, mueve (+27 more)

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.24
Nodes (11): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+3 more)

### Community 115 - "motor.test.ts"
Cohesion: 0.20
Nodes (16): Cómo quedó el Motor (fase 4, beta), desenrollar(), elegirReparto(), etapaMotor(), moverBorde(), partes(), ponerBorde(), ponerParte() (+8 more)

### Community 116 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "Pila"
Cohesion: 0.36
Nodes (3): Pila, cargar(), calcular()

### Community 120 - "ref_estratos.py"
Cohesion: 0.38
Nodes (4): caso(), cortar(), Fin, P_s0()

### Community 121 - "fuego.test.ts"
Cohesion: 0.22
Nodes (4): NODOS_FUEGO, enTope(), MARCA, SIM

### Community 122 - "esBeta"
Cohesion: 0.08
Nodes (24): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Los 7 principios, Pulido de la Capa 3 · Principios (+16 more)

### Community 123 - "fraccionAngulo"
Cohesion: 0.29
Nodes (6): fraccionAngulo(), fraccion(), lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 124 - "textos-2.0.py"
Cohesion: 0.24
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 125 - "pila.md"
Cohesion: 0.29
Nodes (4): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.33
Nodes (5): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio)

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.33
Nodes (6): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Inventario, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 130 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.29
Nodes (7): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 131 - "capa2/config.ts"
Cohesion: 0.50
Nodes (3): Config2, Defecto, Nodo

### Community 132 - "migraciones.test.ts"
Cohesion: 0.32
Nodes (4): LIMPIEZAS, Migracion, MIGRACIONES, migrar()

### Community 133 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (5): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 134 - "Capa 2 · Estratos"
Cohesion: 0.40
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.40
Nodes (4): El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible

### Community 137 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 138 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.50
Nodes (4): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple

### Community 139 - "sectores.ts"
Cohesion: 0.70
Nodes (3): COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.40
Nodes (5): Deshielo, nodo de fuego nuevo, Dónde se ven, Hecho (2026-11-30, rama `julian/hitos-fundicion`), La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (4): Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "La Red de fuego"
Cohesion: 0.50
Nodes (4): Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego

### Community 143 - "Capa 2 · Defectos"
Cohesion: 0.40
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 144 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "miniPila"
Cohesion: 0.28
Nodes (5): caraReliquia(), pintar(), miniPila(), quieta(), salir()

### Community 148 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 149 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.67
Nodes (3): Calibración (2026-11-30, `python balance/sim_capa3.py`), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 150 - "Supernova, estética y puente a la Capa 5"
Cohesion: 0.40
Nodes (4): Estética del vacío, La Supernova (fin de la capa), Puente a la Capa 5, Supernova, estética y puente a la Capa 5

### Community 152 - "El Vacío y π"
Cohesion: 0.40
Nodes (4): Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior), Que no se pueda romper (adentro no se reinicia nada)

### Community 153 - "Logros que son progresión (todas las capas)"
Cohesion: 0.50
Nodes (3): Logros que son progresión (todas las capas), Reglas, Tipos de recompensa

### Community 156 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 157 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (3): Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 161 - "Capa 2 · Interfaz de Cristalización"
Cohesion: 0.40
Nodes (5): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación

### Community 162 - "Capa 2 · Red"
Cohesion: 0.40
Nodes (5): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

## Knowledge Gaps
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `Defectos.svelte`, `guardado.ts`, `pase.test.ts`, `guardado.ts`, `capa2/defectos.ts`, `Opciones.svelte`, `sonido.ts`, `capa3/fuego.ts`, `guias_capa3.test.ts`, `package.json`, `Automatizacion.svelte`, `Tienda.svelte`, `Escarcha.svelte`, `snapshots.mjs`, `serializar`, `balance_capa3.test.ts`, `estratosLienzo.ts`, `CFG`, `ayudaCapas.ts`, `Pila.svelte`, `motorPagina.ts`, `automatizacion.test.ts`, `optica.test.ts`, `desglose.ts`, `RelicarioResumen.svelte`, `bifurcaciones.ts`, `tick`, `pase.test.ts`, `historial.ts`, `Capas.svelte`, `PopComunidad.svelte`, `lienzo.ts`, `pila.worker.ts`, `motorFuego.ts`, `relicario.test.ts`, `ref_node_fs`, `mantener.test.ts`, `estadoInicial`, `seleccion.test.ts`, `hitos_fundicion.test.ts`, `estratos.ts`, `anillo3.test.ts`, `motor.test.ts`, `rafaga.test.ts`, `fuego.test.ts`, `botones_capa.test.ts`, `migraciones.test.ts`, `sectores.ts`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Defectos.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.08048103607770583 - nodes in this community are weakly interconnected._
- **Why does `Qué se desbloquea` connect `tick` to `red.ts`, `sim_capa2.py`, `estratos.ts`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `guardado.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12473118279569892 - nodes in this community are weakly interconnected._
- **Why does `do_shop()` connect `sim_capa2.py` to `tick`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._