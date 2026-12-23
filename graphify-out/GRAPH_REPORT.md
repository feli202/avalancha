# Graph Report - Avalancha  (2026-12-23)

## Corpus Check
- 381 files · ~407,613 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 3775 nodes · 10789 edges · 162 communities (151 shown, 11 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 391 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7c4ef794`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sim_capa4.py
- beta.test.ts
- ajustes
- desglose.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- formulas.ts
- snapshots.mjs
- guardado.ts
- juego.svelte.ts
- ayudas.svelte.ts
- Red.svelte
- Instalar.svelte
- clips.ts
- Temple.svelte
- Estratos.svelte
- PilaVisual
- ayudaCapas.ts
- play
- Relicario.svelte
- package.json
- Capas.svelte
- Automatizacion.svelte
- miniPilas.ts
- formulas.ts
- Prompts 2 a 11
- Escarcha.svelte
- grillas.ts
- Estrella
- Logros.svelte
- estratosLienzo.ts
- State
- Estadisticas.svelte
- Debug.svelte
- Fuego
- Tabla.svelte
- escarcha_reliquias.test.ts
- Progreso
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- Lienzo
- linea_base.test.ts
- Pila.svelte
- json
- compresion.md
- en.ts
- Capa 1 · Interfaz de la Arena
- Colapso.svelte
- capa3/fuego.ts
- sim_capa2.py
- historial.ts
- ComoFunciona.svelte
- RelicarioResumen.svelte
- probe.py
- bifurcaciones.test.ts
- balance_capa3.test.ts
- estadoInicial
- capturas-capa2.mjs
- produccion
- capa1/config.ts
- limite.ts
- Temperatura, Motor de Brasas y reparto del calor
- formulas.test.ts
- capturas-itch.mjs
- Capa 2 · Interfaz de Cristalización
- PopComunidad.svelte
- pilaVisual.ts
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- recompensas.test.ts
- mover1
- Tabla.svelte
- strings/index.ts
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
- Capa 2 · Defectos
- mantener
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Capa 2 · Relicario de Cristal
- medir-capa3.mjs
- Arena
- src/main.ts
- Lamina.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- Ritmo, balance e implementación
- capturas-visual.mjs
- cursores.mjs
- Opciones.svelte
- capturas-ios-app.mjs
- partida50.mjs
- geometrias_capa4.mjs
- core/index.ts
- formato
- mantener.test.ts
- arco
- Pulido · Ritmo nuevo (10–12 h activas)
- capa3/fuego.ts
- Capa 2 · Bucle, producción y balance
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- relicario.test.ts
- Vigia
- escalado.test.ts
- fraccionAngulo
- textos-2.0.py
- medir-estratos.mjs
- Endgame: cuatro mecánicas nuevas
- ref_node_fs
- limpieza.test.ts
- Índice de la documentación
- Jugador
- color.ts
- Pila
- estrella.ts
- logros.md
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- marcos.ts
- motor_requisito.test.ts
- conexiones.ts
- Ritmo, balance e implementación
- Supernova, estética y puente a la Capa 5
- Capa 2 · Estratos
- comprobar.sh
- Colaborar en Avalancha
- anillo3.test.ts
- Sí
- cristal.ts
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- INDICE.md
- README.md
- miniPila
- Pulido · Calor de la pila, dos temperaturas y Temple
- Escalado e Ignición
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- caraReliquia
- Tienda.svelte
- arquitectura.md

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
- `Fase 11 (auditoría)` --references--> `densidadFuego()`  [INFERRED]
  docs/capa3/temperatura_motor.md → src/capas/capa3/fuego.ts
- `Cómo se ve` --references--> `compraGrande()`  [INFERRED]
  docs/capa2/red.md → src/capas/capa2/red.ts
- `Cómo se abren` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/bifurcaciones.md → src/capas/capa3/fuego.ts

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

## Communities (162 total, 11 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.05
Nodes (40): ablandar(), acomodar(), bot_vacio(), brasas(), buy_casc(), buy_mut(), cargar(), chequear() (+32 more)

### Community 1 - "beta.test.ts"
Cohesion: 0.08
Nodes (31): Puerta de la beta (fase 1B), campoInvalido(), Almacen, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo(), leerAntesDeBeta() (+23 more)

### Community 2 - "ajustes"
Cohesion: 0.29
Nodes (8): finCapa2(), ajustes, activas(), enviar(), eventosNuevos(), franja(), mirar(), sinRastreo()

### Community 3 - "desglose.ts"
Cohesion: 0.21
Nodes (29): cascadaC(), cascadaEf(), Exp, GRANOS_MAX, multAnillos(), multCascada(), multColor(), mutEf() (+21 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (54): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+46 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (46): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+38 more)

### Community 7 - "formulas.ts"
Cohesion: 0.07
Nodes (70): En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargaHecha(), cargas1(), cargasAbiertas(), cargasCompletas() (+62 more)

### Community 8 - "snapshots.mjs"
Cohesion: 0.18
Nodes (7): adentro, bin, fotos, granos, pila, radio, TAMANOS

### Community 9 - "guardado.ts"
Cohesion: 0.07
Nodes (41): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), maxCascada(), migrarRelicario(), esBifurcacion() (+33 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.05
Nodes (62): Guías, MarcaBeta, log10E(), registrar(), instantanea(), avisoActivo(), uiMs(), a (+54 more)

### Community 11 - "ayudas.svelte.ts"
Cohesion: 0.15
Nodes (26): Cómo quedó la Temperatura (fase 3, beta), anillos(), densidad(), cuadro(), efectoCompra(), tipCompra(), tipAporte(), densidadRed() (+18 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (52): ancho, ARG_FUEGO, ARG_HIELO, arrastro, bajoHielo(), bifurca, caja, centro (+44 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.04
Nodes (67): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), exportar(), aB64() (+59 more)

### Community 14 - "clips.ts"
Cohesion: 0.16
Nodes (20): BRILLO, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer(), correr() (+12 more)

### Community 15 - "Temple.svelte"
Cohesion: 0.09
Nodes (20): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+12 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.05
Nodes (58): Implementado (fase 8, 2026-12-01), Pulido · Defectos con giro, En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), Pulido · La Óptica (le da salida al Vidrio), opticaCargas(), abierto, AUTOS_ESTRATOS, canvas (+50 more)

### Community 17 - "PilaVisual"
Cohesion: 0.08
Nodes (4): Dibujo, Respuesta, PilaVisual, C

### Community 18 - "ayudaCapas.ts"
Cohesion: 0.06
Nodes (36): POR_MEMORIA, CARGAS, DEFECTOS_11, COMPRAS_ESQUIRLAS, SECTORES, AUTOS_BETA, COMPRAS_AUTO, en (+28 more)

### Community 19 - "play"
Cohesion: 0.09
Nodes (12): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+4 more)

### Community 20 - "Relicario.svelte"
Cohesion: 0.08
Nodes (26): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+18 more)

### Community 21 - "package.json"
Cohesion: 0.06
Nodes (37): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1, typescript@^7.0.2 (+29 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.06
Nodes (40): colorLluvia, sacarFoto(), alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar (+32 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.07
Nodes (21): MODOS, Cantidad, tieneAuto(), activa, CANTIDADES, COLOR, columnas, HITO_DE (+13 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.08
Nodes (34): ALTO, ANCHO, anillos(), azar(), cache, circulo(), cola, dibujar() (+26 more)

### Community 25 - "formulas.ts"
Cohesion: 0.14
Nodes (36): Cómo quedó (fase 6, beta), curva(), expCascada, expCaudal, expColor(), expMutacion(), limiteCascada(), limiteMutacion() (+28 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.07
Nodes (54): brilloEscarcha(), costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), escarchaEterna(), esquirlasAlRomper(), esquirlasPorSegundo() (+46 more)

### Community 28 - "grillas.ts"
Cohesion: 0.47
Nodes (4): Grilla, GRILLA_INICIAL, grillaPorId(), GRILLAS

### Community 30 - "Logros.svelte"
Cohesion: 0.05
Nodes (53): ANILLO3, brillo, { lista, ver }, ESCENAS, paletaBase(), EFECTOS, FONDOS, PALETAS (+45 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.05
Nodes (38): ALTO, ANCHO, armarMuro(), Banda, banda(), BANDAS, capacidad(), Embudo (+30 more)

### Community 32 - "State"
Cohesion: 0.05
Nodes (40): MutId, CFG2, Config2, Defecto, NIVEL_MAX_RED, Nodo, CFG3, Config3 (+32 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.05
Nodes (37): ayuda(), down(), focus(), leave(), mostrar(), ocultar(), FUENTES_V, abiertos (+29 more)

### Community 34 - "Debug.svelte"
Cohesion: 0.16
Nodes (10): RITMO_MAX, IDS, finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos (+2 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.18
Nodes (14): LLAMA, crear(), dibujarEspectro(), Linea, LINEAS, MAX, VISIBLE, xDeOnda() (+6 more)

### Community 37 - "escarcha_reliquias.test.ts"
Cohesion: 0.22
Nodes (6): caliente(), conFuego(), desde(), i0, MARCA, Ref

### Community 38 - "Progreso"
Cohesion: 0.08
Nodes (23): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Los 7 principios, Pulido de la Capa 3 · Principios (+15 more)

### Community 39 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.67
Nodes (3): Deshielo, nodo de fuego nuevo, Dónde se ven, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 41 - "linea_base.test.ts"
Cohesion: 0.23
Nodes (11): entrarDefecto(), avanzada(), base, conFuego(), fnv(), huella(), nodo, ordenar() (+3 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.04
Nodes (57): svelte, bajar(), cajaAlto, cajaAncho, comp, dedos, distancia(), Efecto (+49 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "compresion.md"
Cohesion: 0.10
Nodes (16): Capa 1 · La pila (física y pila visual), Física real que sostiene la economía, Pila visual, Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), Capa 2 · Red, Costos (log10 de Cristales) (+8 more)

### Community 45 - "en.ts"
Cohesion: 0.17
Nodes (3): MecTxt, N, NodoTxt

### Community 46 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.18
Nodes (11): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Logros, Revelado progresivo (`revelado` en config), Tienda (+3 more)

### Community 47 - "Colapso.svelte"
Cohesion: 0.10
Nodes (22): A, EJ, foto, g(), gana, H, largo(), MARCAS (+14 more)

### Community 48 - "capa3/fuego.ts"
Cohesion: 0.08
Nodes (65): Cómo quedó el Escalado (fase 9, solo en la beta), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), Estado (2026-12-23), cicloCargas(), conReintento(), enfriandoEf() (+57 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (18): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic() (+10 more)

### Community 50 - "historial.ts"
Cohesion: 0.29
Nodes (10): contarAvalancha(), Corrida, Historial, historialVacio(), limpiarHistorial(), MAX_CORRIDAS, muestraAvalancha(), num() (+2 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.09
Nodes (24): CapaAyuda, entrada(), ACENTO, actual, avalanchas, caja, capa, costoAnillo() (+16 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.08
Nodes (29): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+21 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.test.ts"
Cohesion: 0.17
Nodes (23): Cómo se abren, En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo, lado(), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES (+15 more)

### Community 55 - "balance_capa3.test.ts"
Cohesion: 0.08
Nodes (63): Las liberaciones (se abren en momentos distintos), Hecho (2026-11-30, rama `julian/hitos-fundicion`), autoActivo(), comprimir(), puedeComprimir(), ultimaCompresion(), umbralLog10(), congelada() (+55 more)

### Community 56 - "estadoInicial"
Cohesion: 0.05
Nodes (44): Receta: agregar una capa (Capa N), break_infinity.js, vitest, encenderTodo(), CFG1, MUTACIONES, INFINITO, ESTRATOS (+36 more)

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 58 - "produccion"
Cohesion: 0.24
Nodes (9): caudal(), energiaPorGrano(), produccion(), empuje(), factorCaudal(), velocidadEstrato(), base, prodLog() (+1 more)

### Community 59 - "capa1/config.ts"
Cohesion: 0.29
Nodes (7): Progreso fuera de línea (las dos capas), Config1, Curva, Ausencia, fueraDeLinea(), fueraDeLineaPasos(), topeHoras()

### Community 60 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 61 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.33
Nodes (6): El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 62 - "formulas.test.ts"
Cohesion: 0.36
Nodes (6): costoCascada(), costoCaudal(), costoColor(), costoMutacion(), precioArenaLog10(), con()

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "Capa 2 · Interfaz de Cristalización"
Cohesion: 0.40
Nodes (5): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.24
Nodes (14): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+6 more)

### Community 66 - "pilaVisual.ts"
Cohesion: 0.13
Nodes (17): GrillaId, BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, CENTRO (+9 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "recompensas.test.ts"
Cohesion: 0.06
Nodes (75): Automatización (de todo el juego), Panel, Qué se desbloquea, Cómo quedó la Ignición (fase 10, solo en la beta), Cómo quedó (fase 1A, para todos, sin la marca de beta), Capa 2 (Fuego, en beta), autoDisponible(), umbralDe() (+67 more)

### Community 70 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 71 - "Tabla.svelte"
Cohesion: 0.15
Nodes (14): lienzo(), e, ELEMENTOS, foto, fuertes, grupo(), nh, NOMBRES (+6 more)

### Community 72 - "strings/index.ts"
Cohesion: 0.05
Nodes (44): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), Reglas vigentes, HITOS_HECHOS, desde, f, ganados, lista, p (+36 more)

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

### Community 82 - "Player"
Cohesion: 0.08
Nodes (4): bonos(), Bonos, por(), Player

### Community 83 - "MiniPila.svelte"
Cohesion: 0.19
Nodes (15): COLOR_CSS, activas, caidos, clic(), cola, derrumbar(), derrumbes, encolar() (+7 more)

### Community 84 - "ref_node_child_process"
Cohesion: 0.16
Nodes (8): clips(), cdp(), edge, ev(), ICONOS, pend, ws, commit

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

### Community 89 - "Capa 2 · Defectos"
Cohesion: 0.33
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 90 - "mantener"
Cohesion: 0.36
Nodes (5): mantener(), cortar(), down(), move(), paso()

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

### Community 95 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.33
Nodes (6): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "Arena"
Cohesion: 0.19
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 98 - "src/main.ts"
Cohesion: 0.16
Nodes (10): @fontsource/space-grotesk@^5.3.0, @fontsource/space-grotesk, escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar() (+2 more)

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

### Community 103 - "Ritmo, balance e implementación"
Cohesion: 0.50
Nodes (4): Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "Opciones.svelte"
Cohesion: 0.04
Nodes (46): DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, BETA_ABIERTA, abierta, alCuerpo() (+38 more)

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (6): correr(), DIAG, GEO, hex(), RECTOS, xy()

### Community 110 - "core/index.ts"
Cohesion: 0.16
Nodes (15): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Capa, CAPAS, Clave (+7 more)

### Community 111 - "formato"
Cohesion: 0.07
Nodes (36): esq(), abrePieza(), costoTexto(), cuesta(), vale(), Moneda, Via, corre() (+28 more)

### Community 112 - "mantener.test.ts"
Cohesion: 0.13
Nodes (16): 2026-11-30, compraGrande(), apretarNodo(), cortar(), down(), move(), otro(), paso() (+8 more)

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 115 - "capa3/fuego.ts"
Cohesion: 0.15
Nodes (26): Cómo quedó el Motor (fase 4, beta), Antes del 2026-11-30, abiertos(), desenrollar(), elegirReparto(), etapaMotor(), fraccionAngulo(), moverBorde() (+18 more)

### Community 116 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.14
Nodes (12): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+4 more)

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "sonido.ts"
Cohesion: 0.17
Nodes (29): comprar(), tomar(), abrir(), ACORDES, aplicarVolumen(), arenita(), avalancha(), azar() (+21 more)

### Community 120 - "relicario.test.ts"
Cohesion: 0.18
Nodes (11): enEngarce(), engarzarSel(), tocarEngarce(), desequipar(), equipar(), espacios(), lava(), Regla (+3 more)

### Community 121 - "Vigia"
Cohesion: 0.23
Nodes (3): capicua(), num(), Vigia

### Community 122 - "escalado.test.ts"
Cohesion: 0.08
Nodes (22): La escalera, Cómo quedó el aspecto (fase 4, beta), Cómo quedó (fase 3, beta), Fase 6 (beta), Fase 7 (beta), Fase 9 (beta), La Red de fuego, Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s) (+14 more)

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
Cohesion: 0.22
Nodes (7): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 127 - "ref_node_fs"
Cohesion: 0.12
Nodes (15): abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'] (+7 more)

### Community 128 - "limpieza.test.ts"
Cohesion: 0.16
Nodes (18): Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), tomar(), tomar(), devolverPulido(), elegir(), equiparMejores(), fusionables() (+10 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.29
Nodes (7): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 131 - "color.ts"
Cohesion: 0.26
Nodes (14): gris(), aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro() (+6 more)

### Community 132 - "Pila"
Cohesion: 0.36
Nodes (4): Pila, cargar(), pilaDe(), calcular()

### Community 133 - "estrella.ts"
Cohesion: 0.16
Nodes (14): nucleo, pintar, BRILLO, CALOR, crearEstrella(), Foto, lineal(), luz() (+6 more)

### Community 134 - "logros.md"
Cohesion: 0.50
Nodes (3): Logros que son progresión (todas las capas), Reglas, Tipos de recompensa

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.33
Nodes (5): Dos temperaturas, El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "marcos.ts"
Cohesion: 0.18
Nodes (8): dibujarMarco(), circulo(), Ctx, marco(), Toma, conMarco(), vistaMarco(), pintar()

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.36
Nodes (5): Sector, fichaSector(), COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "conexiones.ts"
Cohesion: 0.12
Nodes (30): Cómo quedó (fase 3, solo en la beta), En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, tipRefrigerante(), brasasAlFundir(), costoHorno(), fundirVidrio(), hornoEncendido() (+22 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.18
Nodes (9): Lo que da el simulador (2026-12-23), Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas), Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior) (+1 more)

### Community 142 - "Supernova, estética y puente a la Capa 5"
Cohesion: 0.33
Nodes (4): Estética del vacío, La Supernova (fin de la capa), Puente a la Capa 5, Supernova, estética y puente a la Capa 5

### Community 144 - "Capa 2 · Estratos"
Cohesion: 0.33
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 149 - "anillo3.test.ts"
Cohesion: 0.29
Nodes (10): pulirSel(), costoPulido(), costoPulidoLog10(), pieza(), puedePulir(), pulir(), Pieza, A3 (+2 more)

### Community 150 - "Sí"
Cohesion: 0.15
Nodes (13): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+5 more)

### Community 156 - "INDICE.md"
Cohesion: 0.11
Nodes (13): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Antes de empezar: migración de partidas (+5 more)

### Community 159 - "miniPila"
Cohesion: 0.60
Nodes (3): miniPila(), quieta(), salir()

### Community 160 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.24
Nodes (7): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple, Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 161 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 162 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 163 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (3): Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 177 - "Tienda.svelte"
Cohesion: 0.10
Nodes (25): abierta(), automatica(), cerrada, claveAuto(), compra(), enTienda, filas, items (+17 more)

### Community 178 - "arquitectura.md"
Cohesion: 0.22
Nodes (4): Arquitectura, Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes)

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `estadoInicial` to `beta.test.ts`, `formulas.ts`, `guardado.ts`, `ayudaCapas.ts`, `package.json`, `Automatizacion.svelte`, `Escarcha.svelte`, `grillas.ts`, `Logros.svelte`, `estratosLienzo.ts`, `State`, `escarcha_reliquias.test.ts`, `linea_base.test.ts`, `Pila.svelte`, `capa3/fuego.ts`, `historial.ts`, `RelicarioResumen.svelte`, `balance_capa3.test.ts`, `produccion`, `limite.ts`, `formulas.test.ts`, `PopComunidad.svelte`, `pilaVisual.ts`, `recompensas.test.ts`, `motorFuego.ts`, `ref_node_child_process`, `core/index.ts`, `mantener.test.ts`, `capa3/fuego.ts`, `rafaga.test.ts`, `relicario.test.ts`, `escalado.test.ts`, `ref_node_fs`, `limpieza.test.ts`, `color.ts`, `estrella.ts`, `marcos.ts`, `motor_requisito.test.ts`, `conexiones.ts`, `anillo3.test.ts`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.046948356807511735 - nodes in this community are weakly interconnected._
- **Why does `svelte` connect `Pila.svelte` to `beta.test.ts`, `ajustes`, `Motor.svelte`, `Instalar.svelte`, `Estratos.svelte`, `Relicario.svelte`, `package.json`, `Automatizacion.svelte`, `State`, `Tabla.svelte`, `estadoInicial`, `PopComunidad.svelte`, `Tabla.svelte`, `strings/index.ts`, `MiniPila.svelte`, `src/main.ts`, `Opciones.svelte`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `beta.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07767722473604827 - nodes in this community are weakly interconnected._
- **Why does `formato()` connect `formato` to `desglose.ts`, `Motor.svelte`, `formulas.ts`, `juego.svelte.ts`, `ayudas.svelte.ts`, `Red.svelte`, `Instalar.svelte`, `Estratos.svelte`, `Relicario.svelte`, `Capas.svelte`, `Automatizacion.svelte`, `Escarcha.svelte`, `State`, `Estadisticas.svelte`, `Pila.svelte`, `Capa 1 · Interfaz de la Arena`, `capa3/fuego.ts`, `ComoFunciona.svelte`, `balance_capa3.test.ts`, `estadoInicial`, `strings/index.ts`, `Opciones.svelte`, `capa3/fuego.ts`, `motor_requisito.test.ts`, `conexiones.ts`, `Tienda.svelte`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._