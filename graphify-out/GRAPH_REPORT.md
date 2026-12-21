# Graph Report - Avalancha  (2026-12-21)

## Corpus Check
- 374 files · ~392,408 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 3627 nodes · 10332 edges · 164 communities (152 shown, 12 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 365 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `12cd0983`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Defectos.svelte
- guardado.ts
- Beta.svelte
- escarcha_reliquias.test.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- capa2/defectos.ts
- Opciones.svelte
- capa3/fuego.ts
- juego.svelte.ts
- strings/index.ts
- Red.svelte
- Instalar.svelte
- clips.ts
- balance_capa3.test.ts
- Estratos.svelte
- PilaVisual
- guias_capa3.test.ts
- play
- Relicario.svelte
- package.json
- Capas.svelte
- Automatizacion.svelte
- miniPilas.ts
- formulas.ts
- Prompts 2 a 11
- Escarcha.svelte
- pila.worker.ts
- Lienzo
- estratos.ts
- estratosLienzo.ts
- App.svelte
- Estadisticas.svelte
- Fuego
- ComoFunciona.svelte
- EstratosLienzo
- esBeta
- escalado_ignicion.md
- ayudaCapas.ts
- ayudas.svelte.ts
- Pila.svelte
- json
- INDICE.md
- red.ts
- banda
- Colapso.svelte
- motorPagina.ts
- l10
- optica.test.ts
- desglose.ts
- RelicarioResumen.svelte
- probe.py
- bifurcaciones.ts
- tick
- pase.ts
- capturas-capa2.mjs
- TIPOS
- Capa 2 · Interfaz de Cristalización
- relicario.test.ts
- Tabla.svelte
- State
- capturas-itch.mjs
- PaseItch.svelte
- PopComunidad.svelte
- Conexiones.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- Vigia
- sim_capa2.py
- tope.ts
- Histograma.svelte
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- TraerPartida.svelte
- compilerOptions
- relicario.ts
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
- vitest
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- MotorTemple.svelte
- medir-capa3.mjs
- ayuda
- estadoInicial
- seleccion.test.ts
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- esMovil
- capturas-visual.mjs
- cursores.mjs
- main.ts
- capturas-ios-app.mjs
- partida50.mjs
- escarcha.ts
- pulir
- formato
- apretarNodo
- arco
- Jugador
- motor.test.ts
- Capa 2 · Bucle, producción y balance
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- ref_estratos.py
- marcos.ts
- arquitectura.md
- fraccionAngulo
- textos-2.0.py
- pila.md
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- elegir
- Índice de la documentación
- Temperatura, Motor de Brasas y reparto del calor
- color.ts
- nivelRed
- estrella.ts
- Capa 2 · Estratos
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- Temple.svelte
- motor_requisito.test.ts
- hitos_autocompradores.md
- Ritmo, balance e implementación
- Pulido · Bifurcaciones fuego o hielo
- exportar
- ritmo_balance.md
- comprobar.sh
- limite.ts
- Colaborar en Avalancha
- capa2/config.ts
- Estilo: visual, sonido, accesibilidad y textos
- Sí
- cristal.ts
- El Vacío y π
- Logros que son progresión (todas las capas)
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- README.md
- PiezaOptica.svelte
- Capa 1 · Interfaz de la Arena
- Capa 2 · Defectos
- Capa 2 · Red
- Capa 2 · Escarcha

## God Nodes (most connected - your core abstractions)
1. `estadoInicial()` - 105 edges
2. `State` - 100 edges
3. `tick()` - 85 edges
4. `deserializar()` - 80 edges
5. `vitest` - 78 edges
6. `jugar2()` - 70 edges
7. `break_infinity.js` - 70 edges
8. `formato()` - 68 edges
9. `txt` - 56 edges
10. `CFG1` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `La estrella (`render/estrella.ts`, WebGL2)` --references--> `cuerpoNegro()`  [INFERRED]
  docs/capa4/arte.md → src/capas/capa4/render/color.ts
- `Cómo se abren` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/bifurcaciones.md → src/capas/capa3/fuego.ts
- `Reglas al implementar` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/principios.md → src/capas/capa3/fuego.ts

## Import Cycles
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 2-file cycle: `src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa2/estratos.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/relicario.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/relicario.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 5-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`

## Communities (164 total, 12 thin omitted)

### Community 0 - "Defectos.svelte"
Cohesion: 0.11
Nodes (31): hitoColor(), volverCon(), cfgRq(), COLOR, conCargas, conGrupo2, foco, nf (+23 more)

### Community 1 - "guardado.ts"
Cohesion: 0.05
Nodes (65): Versiones y migraciones (refactor-escalable), cargas1(), brasasEsquirlaFuego(), limitarTermostato(), campoInvalido(), Almacen, BETA_ABIERTA, codigoValido() (+57 more)

### Community 2 - "Beta.svelte"
Cohesion: 0.09
Nodes (23): finCapa2(), DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, normalizarCodigo(), HASHES_BETA (+15 more)

### Community 3 - "escarcha_reliquias.test.ts"
Cohesion: 0.06
Nodes (23): sinCompras(), tEquilibrio(), tVieja(), i0, MARCA, caliente(), conFuego(), desde() (+15 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (53): frenos(), a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos (+45 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (43): ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar(), comprar_esquirlas() (+35 more)

### Community 7 - "capa2/defectos.ts"
Cohesion: 0.12
Nodes (40): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargaHecha(), cargasAbiertas() (+32 more)

### Community 8 - "Opciones.svelte"
Cohesion: 0.03
Nodes (90): ANILLO3, ESCENAS, paletaBase(), COLORES_DALTONISMO, EFECTOS, FONDOS, MARCOS, PALETAS (+82 more)

### Community 9 - "capa3/fuego.ts"
Cohesion: 0.05
Nodes (58): Cómo quedó (fase 6, beta), Hecho (2026-11-30, rama `julian/hitos-fundicion`), autoDisponible(), encenderTodo(), Config1, Curva, MutId, cascadaEf() (+50 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.05
Nodes (62): Guías, entrar(), MarcaBeta, instantanea(), Aviso, avisoActivo(), uiMs(), a (+54 more)

### Community 11 - "strings/index.ts"
Cohesion: 0.05
Nodes (47): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), svelte, HITOS_HECHOS, Moneda, Via, desde, f, ganados (+39 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (55): aDibujo(), ancho, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca, caja (+47 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.12
Nodes (20): enIframe, EventoInstalar, instalar, leer(), marcarOfrecida(), pedirInstalacion(), Plataforma, plataforma() (+12 more)

### Community 14 - "clips.ts"
Cohesion: 0.14
Nodes (22): BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer() (+14 more)

### Community 15 - "balance_capa3.test.ts"
Cohesion: 0.09
Nodes (28): Capa 2 (Fuego, en beta), comprarFuego(), costoHorno(), costoHornoLog10(), costoRefrigeranteLog10(), ignicion(), mejorarHorno(), ponerReparto() (+20 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.10
Nodes (26): abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel(), cuesta() (+18 more)

### Community 18 - "guias_capa3.test.ts"
Cohesion: 0.12
Nodes (9): en, es, MecTxt, N, NodoTxt, MECANICAS, avanzada, FUENTES (+1 more)

### Community 19 - "play"
Cohesion: 0.14
Nodes (8): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog()

### Community 20 - "Relicario.svelte"
Cohesion: 0.08
Nodes (24): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+16 more)

### Community 21 - "package.json"
Cohesion: 0.06
Nodes (37): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1, typescript@^7.0.2 (+29 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.08
Nodes (25): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+17 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (28): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), MODOS, Cantidad, COMPRAS_AUTO, EN_ORDEN, GrupoAuto (+20 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.07
Nodes (36): ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar(), celdasLlena() (+28 more)

### Community 25 - "formulas.ts"
Cohesion: 0.12
Nodes (42): costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva(), Exp, expCascada, expCaudal (+34 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (35): Cómo quedó el Escalado (fase 9, solo en la beta), esquirlasPorSegundo(), alcance, CELDAS, crece(), D, esq(), eterna (+27 more)

### Community 28 - "pila.worker.ts"
Cohesion: 0.07
Nodes (26): adentro, bin, fotos, granos, pila, radio, TAMANOS, Grilla (+18 more)

### Community 30 - "estratos.ts"
Cohesion: 0.25
Nodes (14): Cómo quedó la Ignición (fase 10, solo en la beta), abrirLlenos(), crecerEstratos(), CURVA, empuje(), escaladoPermeabilidad(), factorCaudal(), flujoEstratos() (+6 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (25): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+17 more)

### Community 32 - "App.svelte"
Cohesion: 0.05
Nodes (41): abierta(), automatica(), cerrada, claveAuto(), enTienda, filas, items, Modo (+33 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (30): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+22 more)

### Community 36 - "ComoFunciona.svelte"
Cohesion: 0.08
Nodes (28): caudal(), brilloEscarcha(), tipAporte(), CapaAyuda, entrada(), ACENTO, actual, avalanchas (+20 more)

### Community 37 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 38 - "esBeta"
Cohesion: 0.09
Nodes (21): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Cómo quedó (fase 3, solo en la beta), La Fundición (+13 more)

### Community 39 - "escalado_ignicion.md"
Cohesion: 0.10
Nodes (15): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3), Escarcha eterna (Frío con fuego), Fase 11 (auditoría), El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero) (+7 more)

### Community 40 - "ayudaCapas.ts"
Cohesion: 0.10
Nodes (25): POR_MEMORIA, MUTACIONES, CARGAS, DEFECTOS, COMPRAS_ESQUIRLAS, MEJORAS_HORNO, NODOS_FUEGO, puedeFundir() (+17 more)

### Community 41 - "ayudas.svelte.ts"
Cohesion: 0.11
Nodes (35): Las liberaciones (se abren en momentos distintos), Cómo quedó (fase 3, beta), ultimaCompresion(), umbralLog10(), anillos(), densidad(), cuadro(), efectoCompra() (+27 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.04
Nodes (53): bajar(), cajaAlto, cajaAncho, comp, dedos, distancia(), Efecto, efecto() (+45 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (17): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+9 more)

### Community 44 - "INDICE.md"
Cohesion: 0.12
Nodes (8): Automatización (de todo el juego), Panel, Puerta de la beta (fase 1B), Antes de empezar: migración de partidas, Espacio-tiempo (mitad de la capa), Constelación (antes, la Red), Nebulosa (antes, la Escarcha) y el Vidrio, Planetas (antes, las reliquias)

### Community 45 - "red.ts"
Cohesion: 0.20
Nodes (23): Qué se desbloquea, precioLog10(), abrirEstrato(), costoAbrir(), costoAbrirLog10(), costoMejora(), costoMejoraLog10(), mejorarEstrato() (+15 more)

### Community 46 - "banda"
Cohesion: 0.24
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 47 - "Colapso.svelte"
Cohesion: 0.10
Nodes (22): A, EJ, foto, g(), gana, H, largo(), MARCAS (+14 more)

### Community 48 - "motorPagina.ts"
Cohesion: 0.12
Nodes (41): En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, En el juego (2026-12-01), escarchaEterna(), cristalesPorSegundo(), hitoCristales(), tipRefrigerante(), brasasAlFundir() (+33 more)

### Community 49 - "l10"
Cohesion: 0.11
Nodes (5): Arena, costo_arena(), l10(), quad(), sin_color()

### Community 50 - "optica.test.ts"
Cohesion: 0.16
Nodes (21): En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), Pulido · La Óptica (le da salida al Vidrio), opticaCargas(), conPieza(), costoTexto(), efectoPieza(), estadoPieza(), valorPieza() (+13 more)

### Community 51 - "desglose.ts"
Cohesion: 0.20
Nodes (28): cascadaC(), multAnillos(), multCascada(), multColor(), mutEf(), valor(), aporteEscarcha(), hayEstratos() (+20 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.09
Nodes (25): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+17 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.ts"
Cohesion: 0.17
Nodes (22): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada() (+14 more)

### Community 55 - "tick"
Cohesion: 0.09
Nodes (56): autoActivo(), comprimir(), puedeComprimir(), CFG1, congelada(), energiaPorGrano(), enInfinito(), INFINITO (+48 more)

### Community 56 - "pase.ts"
Cohesion: 0.19
Nodes (15): Pase de partida (itch.io → GitHub Pages, Safari → app instalada), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv() (+7 more)

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 58 - "TIPOS"
Cohesion: 0.27
Nodes (9): Cuándo y cómo, Guardado, Qué guarda la Capa 2, migrarRelicario(), leerRelicario(), ent(), foto(), leer() (+1 more)

### Community 59 - "Capa 2 · Interfaz de Cristalización"
Cohesion: 0.40
Nodes (5): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación

### Community 60 - "relicario.test.ts"
Cohesion: 0.16
Nodes (12): enEngarce(), engarzarSel(), tocarEngarce(), desequipar(), equipar(), espacios(), lava(), TIPOS (+4 more)

### Community 61 - "Tabla.svelte"
Cohesion: 0.10
Nodes (29): lienzo(), e, ELEMENTOS, foto, fuertes, grupo(), LLAMA, nh (+21 more)

### Community 62 - "State"
Cohesion: 0.14
Nodes (20): Progreso fuera de línea (las dos capas), Ausencia, State, contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), MAX_CORRIDAS (+12 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "PaseItch.svelte"
Cohesion: 0.20
Nodes (10): TRAIDA, borrarHash(), cargar(), codigo, deHash, fallo, filas(), llegada (+2 more)

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.24
Nodes (14): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+6 more)

### Community 66 - "Conexiones.svelte"
Cohesion: 0.19
Nodes (11): Destino, dice, Enlace, lados, lugar(), nombre(), { pantalla }, tip() (+3 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "Vigia"
Cohesion: 0.24
Nodes (3): num(), Vigia, volviste()

### Community 70 - "sim_capa2.py"
Cohesion: 0.09
Nodes (18): addlog(), do_shop(), esq_items(), infinity_reward(), pick_relic(), play_arena(), precio(), primeros() (+10 more)

### Community 71 - "tope.ts"
Cohesion: 0.24
Nodes (9): Cómo quedó (fase 1A, para todos, sin la marca de beta), ESTRATOS, MejoraEstrato, conEst(), Est, gastado(), Linea, pasoTope() (+1 more)

### Community 72 - "Histograma.svelte"
Cohesion: 0.18
Nodes (7): POR_DECADA, AV, { avalanchas }, casillas, recta, xMax, yMax

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.12
Nodes (13): errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], TIPOS, cdp(), edge, errores, espera() (+5 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "TraerPartida.svelte"
Cohesion: 0.20
Nodes (9): enApp(), pegada, abierta, cargar(), cerrar(), hecho, mal, texto (+1 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 78 - "relicario.ts"
Cohesion: 0.19
Nodes (23): Inventario, Cómo quedó (fase 7, beta), acomodar(), ambar(), casilleros(), conFoto(), conRel(), disolver() (+15 more)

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
Cohesion: 0.21
Nodes (10): cdp(), edge, errores, ev(), foto(), medidas(), pend, scroll() (+2 more)

### Community 89 - "vitest"
Cohesion: 0.08
Nodes (25): break_infinity.js, vitest, cargasCompletas(), DefectoId, entrarDefecto(), multBrasas(), beta(), conCargas() (+17 more)

### Community 90 - "mantener.test.ts"
Cohesion: 0.15
Nodes (14): 2026-11-30, compraGrande(), DOBLE_MS, espera(), mantener(), cortar(), down(), move() (+6 more)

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

### Community 95 - "MotorTemple.svelte"
Cohesion: 0.20
Nodes (7): proximoUmbralTemple(), hayTermo, prox, s, T, termo, th

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.11
Nodes (24): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+16 more)

### Community 97 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 98 - "estadoInicial"
Cohesion: 0.06
Nodes (41): 2. Deuda conocida (por gravedad), Capa, CAPAS, Clave, NUCLEO, Clave, conservadas(), permanentes() (+33 more)

### Community 99 - "seleccion.test.ts"
Cohesion: 0.29
Nodes (4): gota(), mezcla(), SALTO_MS, Seleccion

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 101 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "esMovil"
Cohesion: 0.25
Nodes (8): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), esMovil()

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "main.ts"
Cohesion: 0.16
Nodes (10): @fontsource/space-grotesk@^5.3.0, @fontsource/space-grotesk, escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar() (+2 more)

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.20
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "escarcha.ts"
Cohesion: 0.12
Nodes (29): DEFECTOS_11, costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), deshielo(), escarchaActiva(), esquirlasAlRomper() (+21 more)

### Community 110 - "pulir"
Cohesion: 0.52
Nodes (7): pulirSel(), costoPulido(), costoPulidoLog10(), pieza(), puedePulir(), pulir(), esquirlas()

### Community 111 - "formato"
Cohesion: 0.22
Nodes (17): BANDA, binario(), cientifica(), CUADROS, dec(), exponente(), formato(), grupo() (+9 more)

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 115 - "motor.test.ts"
Cohesion: 0.19
Nodes (21): Cómo quedó el Motor (fase 4, beta), Antes del 2026-11-30, abiertos(), desenrollar(), elegirReparto(), etapaMotor(), fraccionAngulo(), moverBorde() (+13 more)

### Community 116 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "sonido.ts"
Cohesion: 0.16
Nodes (30): compra(), comprar(), tomar(), abrir(), ACORDES, aplicarVolumen(), arenita(), avalancha() (+22 more)

### Community 120 - "ref_estratos.py"
Cohesion: 0.38
Nodes (4): caso(), cortar(), Fin, P_s0()

### Community 121 - "marcos.ts"
Cohesion: 0.13
Nodes (19): colorLluvia, dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), desdeFoto(), conMarco() (+11 more)

### Community 122 - "arquitectura.md"
Cohesion: 0.20
Nodes (6): 1. Mapa, 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Arquitectura, Receta: agregar una capa (Capa N)

### Community 123 - "fraccionAngulo"
Cohesion: 0.40
Nodes (4): lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 124 - "textos-2.0.py"
Cohesion: 0.24
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 125 - "pila.md"
Cohesion: 0.40
Nodes (4): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.33
Nodes (5): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio)

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "elegir"
Cohesion: 0.14
Nodes (24): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`) (+16 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 130 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.25
Nodes (7): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 131 - "color.ts"
Cohesion: 0.16
Nodes (19): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, gris(), aRgb() (+11 more)

### Community 132 - "nivelRed"
Cohesion: 0.46
Nodes (8): bajoHielo(), oculto(), vistas, abierto(), anillo(), escarchaAbierta(), nivelRed(), requisitoRed()

### Community 133 - "estrella.ts"
Cohesion: 0.08
Nodes (25): nucleo, bien, foto, GEOMETRIAS, H, pintar, R, { T, salir } (+17 more)

### Community 134 - "Capa 2 · Estratos"
Cohesion: 0.40
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.40
Nodes (4): El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "Temple.svelte"
Cohesion: 0.10
Nodes (29): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Pulido · Calor de la pila, dos temperaturas y Temple, Estado (2026-12-02), cicloCargas() (+21 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.33
Nodes (6): requisitoSector(), Sector, fichaSector(), COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "hitos_autocompradores.md"
Cohesion: 0.10
Nodes (15): Implementado (fase 8, 2026-12-01), Pulido · Defectos con giro, Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2, Pulido · El Motor: la página de la capa, Calibración (2026-11-30, `python balance/sim_capa3.py`) (+7 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (4): Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 143 - "exportar"
Cohesion: 0.36
Nodes (8): exportar(), aManual(), cerrar(), copiarPartida(), llevar(), partidaActual(), alExportar(), alReportar()

### Community 144 - "ritmo_balance.md"
Cohesion: 0.29
Nodes (6): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Resumen, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "limite.ts"
Cohesion: 0.24
Nodes (9): Capa 1 · Compresión e Infinito, Compresión, Infinito, Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), crearAtenuador(), crearLimite() (+1 more)

### Community 148 - "capa2/config.ts"
Cohesion: 0.50
Nodes (3): Config2, Defecto, Nodo

### Community 149 - "Estilo: visual, sonido, accesibilidad y textos"
Cohesion: 0.40
Nodes (5): Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 150 - "Sí"
Cohesion: 0.11
Nodes (17): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+9 more)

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

### Community 160 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.22
Nodes (9): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Logros, Revelado progresivo (`revelado` en config), Tienda (+1 more)

### Community 161 - "Capa 2 · Defectos"
Cohesion: 0.40
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 162 - "Capa 2 · Red"
Cohesion: 0.40
Nodes (5): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

### Community 164 - "Capa 2 · Escarcha"
Cohesion: 0.67
Nodes (3): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `guardado.ts`, `escarcha_reliquias.test.ts`, `capa2/defectos.ts`, `Opciones.svelte`, `capa3/fuego.ts`, `balance_capa3.test.ts`, `guias_capa3.test.ts`, `package.json`, `Automatizacion.svelte`, `formulas.ts`, `pila.worker.ts`, `estratosLienzo.ts`, `App.svelte`, `ayudaCapas.ts`, `Pila.svelte`, `desglose.ts`, `tick`, `relicario.test.ts`, `State`, `PopComunidad.svelte`, `motorFuego.ts`, `ref_node_fs`, `mantener.test.ts`, `estadoInicial`, `seleccion.test.ts`, `formato`, `rafaga.test.ts`, `marcos.ts`, `botones_capa.test.ts`, `color.ts`, `estrella.ts`, `motor_requisito.test.ts`, `limite.ts`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Defectos.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.1051693404634581 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `Escarcha.svelte` to `sim_capa3.py`, `estratos.ts`, `escalado_ignicion.md`, `motorPagina.ts`, `tick`, `formato`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `guardado.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04705003734129948 - nodes in this community are weakly interconnected._
- **Why does `soft_cristales()` connect `sim_capa3.py` to `Escarcha.svelte`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._