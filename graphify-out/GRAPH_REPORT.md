# Graph Report - Avalancha  (2026-12-23)

## Corpus Check
- 384 files · ~402,334 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 3721 nodes · 10700 edges · 174 communities (164 shown, 10 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 383 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `751f26b3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- motorPagina.ts
- guardado.ts
- ajustes
- desglose.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- formulas.ts
- snapshots.mjs
- Defectos.svelte
- juego.svelte.ts
- strings/index.ts
- Red.svelte
- Instalar.svelte
- clips.ts
- produccion_capa4.py
- Estratos.svelte
- PilaVisual
- guias_capa3.test.ts
- play
- Relicario.svelte
- package.json
- Capas.svelte
- Automatizacion.svelte
- miniPilas.ts
- shop.ts
- Prompts 2 a 11
- Escarcha.svelte
- pila.worker.ts
- Debug.svelte
- Logros.svelte
- estratosLienzo.ts
- App.svelte
- Estadisticas.svelte
- math
- Fuego
- Tabla.svelte
- escarcha_reliquias.test.ts
- Progreso
- INDICE.md
- EstratosLienzo
- linea_base.test.ts
- Pila.svelte
- json
- INDICE.md
- nivelRed
- State
- Colapso.svelte
- tEquilibrio
- sim_capa2.py
- core/index.ts
- ComoFunciona.svelte
- RelicarioResumen.svelte
- probe.py
- bifurcaciones.test.ts
- tick
- Avalancha — instrucciones para Claude Code
- capturas-capa2.mjs
- cristalizacion.ts
- HitosFundicion.svelte
- banda
- Temperatura, Motor de Brasas y reparto del calor
- historial.ts
- capturas-itch.mjs
- Ayuda.svelte
- PopComunidad.svelte
- Conexiones.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- recompensas.test.ts
- leerFotos
- Capa 2 · Defectos
- Capa 2 · Relicario de Cristal
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- Vacio.svelte
- compilerOptions
- relicario.ts
- capturas-temple.mjs
- medir-destellos.mjs
- redCaras.ts
- Player
- MiniPila.svelte
- ref_node_child_process
- capturas-defectos.mjs
- capturas-estratos.mjs
- capturas-motor-ficha.mjs
- capturas-parche.mjs
- seleccion.test.ts
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Estilo: visual, sonido, accesibilidad y textos
- medir-capa3.mjs
- Arena
- fuego.test.ts
- Lamina.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- Pulido · Calor de la pila, dos temperaturas y Temple
- capturas-visual.mjs
- cursores.mjs
- Opciones.svelte
- capturas-ios-app.mjs
- partida50.mjs
- geometrias_capa4.mjs
- estadoInicial
- formato
- apretarNodo
- arco
- Ritmo, balance e implementación
- capa3/fuego.ts
- Capa 2 · Bucle, producción y balance
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- marcos.ts
- Vigia
- escalado.test.ts
- fraccionAngulo
- textos-2.0.py
- medir-estratos.mjs
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- limpieza.test.ts
- Índice de la documentación
- La Red de fuego
- color.ts
- historial.ts
- estrella.ts
- Escalado e Ignición
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- Tienda.svelte
- motor_requisito.test.ts
- conexiones.ts
- Ritmo, balance e implementación
- Capa 2 · Cristales e Infinito
- Capa 2 · Escarcha
- rgbT
- comprobar.sh
- ayuda
- Colaborar en Avalancha
- balance_capa3.test.ts
- anillo3.test.ts
- Sí
- cristal.ts
- El Vacío y π
- Capa 1 · La pila (física y pila visual)
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- README.md
- defectos_cargas.md
- Capa 1 · Interfaz de la Arena
- abiertos
- PiezaOptica.svelte
- Pulido · Ritmo nuevo (10–12 h activas)
- relicario.test.ts
- Capa 2 · Estratos
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- Pulido de la Capa 3 · Principios
- punto
- ayudas.svelte.ts
- arquitectura.md
- geometrias_centro_capa4.mjs
- nebulosa_constelacion.md

## God Nodes (most connected - your core abstractions)
1. `estadoInicial()` - 106 edges
2. `State` - 102 edges
3. `tick()` - 87 edges
4. `deserializar()` - 82 edges
5. `vitest` - 79 edges
6. `break_infinity.js` - 72 edges
7. `jugar2()` - 71 edges
8. `formato()` - 70 edges
9. `CFG1` - 59 edges
10. `txt` - 57 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Cómo se abren` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/bifurcaciones.md → src/capas/capa3/fuego.ts
- `Reglas al implementar` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/principios.md → src/capas/capa3/fuego.ts
- `La estrella (`render/estrella.ts`, WebGL2)` --references--> `cuerpoNegro()`  [INFERRED]
  docs/capa4/arte.md → src/capas/capa4/render/color.ts

## Import Cycles
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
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

## Communities (174 total, 10 thin omitted)

### Community 0 - "motorPagina.ts"
Cohesion: 0.10
Nodes (28): enfriandoEf(), CFG3, Config3, enfriando, templeCiclo(), termostato(), calorPorSegundo(), descargaPorSegundo() (+20 more)

### Community 1 - "guardado.ts"
Cohesion: 0.05
Nodes (71): Infinito, Puerta de la beta (fase 1B), Receta: agregar una capa (Capa N), campoInvalido(), Almacen, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA (+63 more)

### Community 2 - "ajustes"
Cohesion: 0.18
Nodes (13): finCapa2(), DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, { onclick }, activas() (+5 more)

### Community 3 - "desglose.ts"
Cohesion: 0.14
Nodes (38): anillos(), cascadaC(), caudal(), energiaPorGrano(), multAnillos(), multCascada(), multColor(), mutEf() (+30 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (49): a, ab, ABRE, APERTURA, arrastrando, avisos, brasasOrbita, caja (+41 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (45): precio(), ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar() (+37 more)

### Community 7 - "formulas.ts"
Cohesion: 0.09
Nodes (56): En el juego (fase 8, 2026-11-26, solo en la beta), baseAnillo(), cargaActual(), cargaHecha(), cargasAbiertas(), cargasCompletas(), cascadaCExtra(), cascadaX() (+48 more)

### Community 8 - "snapshots.mjs"
Cohesion: 0.13
Nodes (10): adentro, bin, fotos, granos, pila, radio, TAMANOS, Pila (+2 more)

### Community 9 - "Defectos.svelte"
Cohesion: 0.11
Nodes (29): CARGAS, puedeEntrar(), volverCon(), cfgRq(), COLOR, conCargas, conGrupo2, entrar() (+21 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.07
Nodes (47): Cómo quedó la Ignición (fase 10, solo en la beta), reliquiasPorInfinito(), unaDeCada(), MarcaBeta, historialVacio(), instantanea(), Aviso, avisoActivo() (+39 more)

### Community 11 - "strings/index.ts"
Cohesion: 0.06
Nodes (42): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), Moneda, Via, MARCAS (+34 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (52): aDibujo(), ancho, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca, caja (+44 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.05
Nodes (49): PWA (`public/manifest.webmanifest`), exportar(), enApp(), enIframe, esMovil(), EventoInstalar, instalar, leer() (+41 more)

### Community 14 - "clips.ts"
Cohesion: 0.15
Nodes (20): BRILLO, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer(), correr() (+12 more)

### Community 15 - "produccion_capa4.py"
Cohesion: 0.20
Nodes (9): bonus_planetas(), chequeos(), en_resonancia(), gravedad(), kepler_periodo(), pozo_activo(), produccion(), radianes() (+1 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.06
Nodes (46): En el código (fase 5, solo en la beta), Implementado (fase 8, 2026-12-01), Fase 9 (beta), opticaCargas(), abierto, abrePieza(), AUTOS_ESTRATOS, canvas (+38 more)

### Community 17 - "PilaVisual"
Cohesion: 0.05
Nodes (4): Lienzo, Respuesta, PilaVisual, C

### Community 18 - "guias_capa3.test.ts"
Cohesion: 0.11
Nodes (11): requisitoSector(), en, es, MecTxt, N, NodoTxt, fichaSector(), avanzada (+3 more)

### Community 19 - "play"
Cohesion: 0.14
Nodes (8): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog()

### Community 20 - "Relicario.svelte"
Cohesion: 0.08
Nodes (28): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+20 more)

### Community 21 - "package.json"
Cohesion: 0.05
Nodes (42): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+34 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.07
Nodes (31): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+23 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.08
Nodes (20): MODOS, Cantidad, activa, CANTIDADES, COLOR, columnas, HITO_DE, pestanas (+12 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.07
Nodes (36): ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar(), celdasLlena() (+28 more)

### Community 25 - "shop.ts"
Cohesion: 0.13
Nodes (41): Cómo quedó (fase 6, beta), Capa 2 (Fuego, en beta), cascadaEf(), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva() (+33 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (49): costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), escarchaActiva(), escarchaEterna(), esquirlasPorSegundo(), factoresCrecimiento() (+41 more)

### Community 28 - "pila.worker.ts"
Cohesion: 0.08
Nodes (29): Grilla, GRILLA_INICIAL, GrillaId, grillaPorId(), GRILLAS, BRASA_S, ESTELA_S, FONDO (+21 more)

### Community 29 - "Debug.svelte"
Cohesion: 0.20
Nodes (8): IDS, finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos, saltar()

### Community 30 - "Logros.svelte"
Cohesion: 0.05
Nodes (54): ANILLO3, ESCENAS, paletaBase(), COLORES_DALTONISMO, EFECTOS, FONDOS, MARCOS, PALETAS (+46 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (25): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+17 more)

### Community 32 - "App.svelte"
Cohesion: 0.08
Nodes (23): svelte, accion(), alInf, alta, arrastre, comp, conFundir, def (+15 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (31): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+23 more)

### Community 34 - "math"
Cohesion: 0.11
Nodes (12): caso(), cortar(), Fin, P_s0(), chequear(), colapsos_hasta(), costo(), k_minimo() (+4 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.10
Nodes (25): lienzo(), e, ELEMENTOS, foto, fuertes, grupo(), LLAMA, nh (+17 more)

### Community 37 - "escarcha_reliquias.test.ts"
Cohesion: 0.10
Nodes (16): Automatización (de todo el juego), Panel, Qué se desbloquea, Antes del 2026-11-30, autoDisponible(), encenderTodo(), redConFuego(), AUTOS_BETA (+8 more)

### Community 38 - "Progreso"
Cohesion: 0.14
Nodes (12): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos (+4 more)

### Community 39 - "INDICE.md"
Cohesion: 0.09
Nodes (16): Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo (+8 more)

### Community 40 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 41 - "linea_base.test.ts"
Cohesion: 0.36
Nodes (7): fnv(), huella(), nodo, ordenar(), PARTIDAS, prestigios(), resumen()

### Community 42 - "Pila.svelte"
Cohesion: 0.06
Nodes (35): bajar(), cajaAlto, cajaAncho, comp, dedos, distancia(), Efecto, efecto() (+27 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "INDICE.md"
Cohesion: 0.14
Nodes (8): Capa 1 · Compresión e Infinito, Compresión, Antes de empezar: migración de partidas, Espacio-tiempo (mitad de la capa), Logros que son progresión (todas las capas), Reglas, Tipos de recompensa, Planetas (antes, las reliquias)

### Community 45 - "nivelRed"
Cohesion: 0.52
Nodes (7): bajoHielo(), oculto(), vistas, abierto(), escarchaAbierta(), nivelRed(), requisitoRed()

### Community 46 - "State"
Cohesion: 0.06
Nodes (38): POR_MEMORIA, Hito, HITOS, LISTA_HITOS, proximoHito(), AUTOS_BETA, COMPRAS_AUTO, State (+30 more)

### Community 47 - "Colapso.svelte"
Cohesion: 0.11
Nodes (18): A, EJ, foto, g(), gana, H, largo(), MARCAS (+10 more)

### Community 48 - "tEquilibrio"
Cohesion: 0.14
Nodes (19): En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), calentar(), cambiarModo(), comprarRefrigerante(), costoRefrigerante(), golpeCalor() (+11 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (19): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), l10(), _load() (+11 more)

### Community 50 - "core/index.ts"
Cohesion: 0.07
Nodes (32): break_infinity.js, vitest, Config1, Curva, MutId, Capa, CAPAS, Clave (+24 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.06
Nodes (50): infinitoRoto(), defectosCompletos(), brilloEscarcha(), deshielo(), esquirlasAlRomper(), abrirLlenos(), crecerEstratos(), empuje() (+42 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.09
Nodes (23): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+15 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.test.ts"
Cohesion: 0.12
Nodes (28): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada() (+20 more)

### Community 55 - "tick"
Cohesion: 0.09
Nodes (45): Progreso fuera de línea (las dos capas), autoActivo(), comprimir(), puedeComprimir(), CFG1, MUTACIONES, congelada(), enInfinito() (+37 more)

### Community 56 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.24
Nodes (8): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws

### Community 58 - "cristalizacion.ts"
Cohesion: 0.17
Nodes (13): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), migrarRelicario(), completar(), leerDefectos() (+5 more)

### Community 59 - "HitosFundicion.svelte"
Cohesion: 0.20
Nodes (9): HITOS_HECHOS, desde, f, ganados, lista, p, prox, s (+1 more)

### Community 60 - "banda"
Cohesion: 0.24
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 61 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.29
Nodes (7): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 62 - "historial.ts"
Cohesion: 0.20
Nodes (6): AV, { avalanchas }, casillas, recta, xMax, yMax

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "Ayuda.svelte"
Cohesion: 0.12
Nodes (23): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Guías, Momentos, Navegación, a, anillo (+15 more)

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.22
Nodes (15): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+7 more)

### Community 66 - "Conexiones.svelte"
Cohesion: 0.09
Nodes (20): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+12 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "recompensas.test.ts"
Cohesion: 0.08
Nodes (51): Cómo quedó (fase 1A, para todos, sin la marca de beta), umbralDe(), CFG2, Config2, Defecto, abrirEstrato(), costoAbrir(), costoAbrirLog10() (+43 more)

### Community 70 - "leerFotos"
Cohesion: 0.40
Nodes (3): pilaPara(), leerFotos(), datos

### Community 71 - "Capa 2 · Defectos"
Cohesion: 0.40
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 72 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.40
Nodes (5): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.16
Nodes (10): TIPOS, cdp(), edge, errores, espera(), ev(), medir(), [modo, origen, archivo, out = '.', ahorro = 'normal'] (+2 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "Vacio.svelte"
Cohesion: 0.15
Nodes (11): bien, foto, GEOMETRIAS, H, R, { T, salir }, vertical, W (+3 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 78 - "relicario.ts"
Cohesion: 0.17
Nodes (24): Inventario, Cómo quedó (fase 7, beta), disolverSel(), acomodar(), ambar(), casilleros(), conFoto(), conRel() (+16 more)

### Community 79 - "capturas-temple.mjs"
Cohesion: 0.18
Nodes (12): cdp(), edge, errores, ev(), foto(), fps(), pend, perfil (+4 more)

### Community 80 - "medir-destellos.mjs"
Cohesion: 0.15
Nodes (12): cdp(), cuadros, edge, errores, ESCENARIOS, ev(), pend, perfil (+4 more)

### Community 81 - "redCaras.ts"
Cohesion: 0.25
Nodes (14): brasas, ramas, vecinos(), cache, cara(), EMBLEMA, fuera(), h() (+6 more)

### Community 82 - "Player"
Cohesion: 0.09
Nodes (4): bonos(), Bonos, por(), Player

### Community 83 - "MiniPila.svelte"
Cohesion: 0.19
Nodes (15): COLOR_CSS, activas, caidos, clic(), cola, derrumbar(), derrumbes, encolar() (+7 more)

### Community 84 - "ref_node_child_process"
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

### Community 89 - "seleccion.test.ts"
Cohesion: 0.29
Nodes (4): gota(), mezcla(), SALTO_MS, Seleccion

### Community 90 - "mantener.test.ts"
Cohesion: 0.11
Nodes (19): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos, 2026-11-30, compraGrande(), DOBLE_MS (+11 more)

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

### Community 95 - "Estilo: visual, sonido, accesibilidad y textos"
Cohesion: 0.40
Nodes (5): Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "Arena"
Cohesion: 0.10
Nodes (5): Arena, efectivo(), extra(), Jugador, partida_real()

### Community 98 - "fuego.test.ts"
Cohesion: 0.22
Nodes (4): NIVEL_MAX_RED, enTope(), MARCA, SIM

### Community 99 - "Lamina.svelte"
Cohesion: 0.20
Nodes (8): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, GRANOS, { id }

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 101 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.50
Nodes (4): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.10
Nodes (17): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+9 more)

### Community 106 - "Opciones.svelte"
Cohesion: 0.05
Nodes (38): escucharInstalacion(), AVISOS, anotar(), errores, escucharErrores(), entrarALaBeta(), reemplazarPartida(), volverDeLaBeta() (+30 more)

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.20
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.40
Nodes (5): DIAG, GEO, [L, W, M, SEED], medir(), xr()

### Community 110 - "estadoInicial"
Cohesion: 0.08
Nodes (29): esBifurcacion(), brasasEsquirlaFuego(), tVieja(), ceros(), estadoInicial(), Plano, deDec(), ent() (+21 more)

### Community 111 - "formato"
Cohesion: 0.11
Nodes (21): hayTermo, prox, s, T, termo, th, BANDA, binario() (+13 more)

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (5): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 115 - "capa3/fuego.ts"
Cohesion: 0.14
Nodes (30): Cómo quedó el Motor (fase 4, beta), ABRE, avanzarVuelta(), calor(), desenrollar(), elegirReparto(), etapaMotor(), extraSector() (+22 more)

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
Cohesion: 0.12
Nodes (35): comprar(), encender(), pulso(), comprarFuegoYa(), crearAtenuador(), crearLimite(), crearRefresco(), abrir() (+27 more)

### Community 120 - "marcos.ts"
Cohesion: 0.17
Nodes (11): colorLluvia, dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), Toma, conMarco() (+3 more)

### Community 121 - "Vigia"
Cohesion: 0.18
Nodes (9): capicua(), Contadores, contadoresVacios(), monocromo(), num(), transicion(), Vigia, volviste() (+1 more)

### Community 122 - "escalado.test.ts"
Cohesion: 0.12
Nodes (28): Cómo quedó el Escalado (fase 9, solo en la beta), blando(), cerrarInfinito(), cristalesAlInfinito(), cristalesPorSegundo(), enElOptimo(), hitoCristales(), infinitoAutoListo() (+20 more)

### Community 123 - "fraccionAngulo"
Cohesion: 0.40
Nodes (4): lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 124 - "textos-2.0.py"
Cohesion: 0.24
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 125 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.33
Nodes (5): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio)

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "limpieza.test.ts"
Cohesion: 0.14
Nodes (17): Fusión, Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), devolverPulido(), equiparMejores(), fusionarSolas(), fusionSola(), ordenarResumen() (+9 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 130 - "La Red de fuego"
Cohesion: 0.50
Nodes (4): Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego

### Community 131 - "color.ts"
Cohesion: 0.28
Nodes (13): gris(), aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro() (+5 more)

### Community 132 - "historial.ts"
Cohesion: 0.23
Nodes (11): contarAvalancha(), Corrida, Historial, limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+3 more)

### Community 133 - "estrella.ts"
Cohesion: 0.17
Nodes (19): pintar, nucleo, pintar, BRILLO, CALOR, crearEstrella(), lineal(), luz() (+11 more)

### Community 134 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.40
Nodes (4): El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "Tienda.svelte"
Cohesion: 0.10
Nodes (21): abierta(), automatica(), cerrada, claveAuto(), enTienda, filas, items, Modo (+13 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.70
Nodes (3): COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "conexiones.ts"
Cohesion: 0.13
Nodes (26): Pulido · Las Brasas, de nuevo, Estado (2026-12-23), cicloCargas(), reglaCalor(), tipRefrigerante(), brasasAlFundir(), calorPila(), calorProduccionLog10() (+18 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (4): Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "Capa 2 · Cristales e Infinito"
Cohesion: 0.67
Nodes (3): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4)

### Community 143 - "Capa 2 · Escarcha"
Cohesion: 0.67
Nodes (3): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

### Community 144 - "rgbT"
Cohesion: 0.67
Nodes (3): colorT(), PALETA, rgbT()

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 148 - "balance_capa3.test.ts"
Cohesion: 0.09
Nodes (37): Cómo quedó (fase 3, solo en la beta), Hecho (2026-11-30, rama `julian/hitos-fundicion`), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), precioLog10(), comprarFuego(), costoHornoLog10(), costoRefrigeranteLog10(), fundicionAutoLista() (+29 more)

### Community 149 - "anillo3.test.ts"
Cohesion: 0.36
Nodes (9): pulirSel(), costoPulido(), costoPulidoLog10(), equipadas(), pieza(), puedePulir(), pulir(), A3 (+1 more)

### Community 150 - "Sí"
Cohesion: 0.11
Nodes (17): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+9 more)

### Community 152 - "El Vacío y π"
Cohesion: 0.40
Nodes (4): Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior), Que no se pueda romper (adentro no se reinicia nada)

### Community 153 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.40
Nodes (4): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual

### Community 156 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 157 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (3): Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 160 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.20
Nodes (10): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Logros, Revelado progresivo (`revelado` en config), Tienda (+2 more)

### Community 161 - "abiertos"
Cohesion: 0.42
Nodes (9): abiertos(), actual(), agarrar(), arrastrar(), fraccion(), guardar(), pasoPct(), ponerPct() (+1 more)

### Community 163 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 164 - "relicario.test.ts"
Cohesion: 0.21
Nodes (11): fusionarGrupo(), soltarSobre(), tomar(), tomar(), elegir(), fusionables(), fusionar(), fusionarTodo() (+3 more)

### Community 165 - "Capa 2 · Estratos"
Cohesion: 0.40
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 169 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 172 - "Pulido de la Capa 3 · Principios"
Cohesion: 0.50
Nodes (3): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar

### Community 173 - "punto"
Cohesion: 0.67
Nodes (3): agarrarLupa(), moverLupa(), punto()

### Community 177 - "ayudas.svelte.ts"
Cohesion: 0.12
Nodes (34): Las liberaciones (se abren en momentos distintos), Cómo quedó (fase 3, beta), ultimaCompresion(), umbralLog10(), densidad(), efectoCompra(), esq(), tipCompra() (+26 more)

### Community 178 - "arquitectura.md"
Cohesion: 0.13
Nodes (11): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas (+3 more)

### Community 181 - "geometrias_centro_capa4.mjs"
Cohesion: 0.50
Nodes (3): DIAG, GEO, [L, G, V]

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `motorPagina.ts`, `guardado.ts`, `desglose.ts`, `formulas.ts`, `Estratos.svelte`, `guias_capa3.test.ts`, `package.json`, `Automatizacion.svelte`, `pila.worker.ts`, `Logros.svelte`, `estratosLienzo.ts`, `App.svelte`, `escarcha_reliquias.test.ts`, `linea_base.test.ts`, `State`, `tEquilibrio`, `bifurcaciones.test.ts`, `tick`, `PopComunidad.svelte`, `recompensas.test.ts`, `leerFotos`, `motorFuego.ts`, `ref_node_child_process`, `seleccion.test.ts`, `mantener.test.ts`, `fuego.test.ts`, `estadoInicial`, `capa3/fuego.ts`, `rafaga.test.ts`, `sonido.ts`, `marcos.ts`, `escalado.test.ts`, `botones_capa.test.ts`, `limpieza.test.ts`, `color.ts`, `motor_requisito.test.ts`, `balance_capa3.test.ts`, `anillo3.test.ts`, `relicario.test.ts`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `motorPagina.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1039136302294197 - nodes in this community are weakly interconnected._
- **Why does `formato()` connect `ayudas.svelte.ts` to `desglose.ts`, `Motor.svelte`, `Defectos.svelte`, `juego.svelte.ts`, `strings/index.ts`, `Red.svelte`, `Instalar.svelte`, `Estratos.svelte`, `guias_capa3.test.ts`, `Relicario.svelte`, `Capas.svelte`, `Automatizacion.svelte`, `Escarcha.svelte`, `App.svelte`, `Estadisticas.svelte`, `escarcha_reliquias.test.ts`, `Pila.svelte`, `core/index.ts`, `ComoFunciona.svelte`, `tick`, `historial.ts`, `Opciones.svelte`, `formato`, `escalado.test.ts`, `Tienda.svelte`, `conexiones.ts`, `Capa 1 · Interfaz de la Arena`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `guardado.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04690026954177898 - nodes in this community are weakly interconnected._
- **Why does `svelte` connect `App.svelte` to `guardado.ts`, `Motor.svelte`, `strings/index.ts`, `Instalar.svelte`, `Estratos.svelte`, `Relicario.svelte`, `package.json`, `Capas.svelte`, `Automatizacion.svelte`, `Tabla.svelte`, `Pila.svelte`, `State`, `core/index.ts`, `PopComunidad.svelte`, `MiniPila.svelte`, `Opciones.svelte`, `estrella.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._