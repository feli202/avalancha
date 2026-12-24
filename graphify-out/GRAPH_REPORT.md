# Graph Report - Avalancha  (2026-12-24)

## Corpus Check
- 402 files · ~436,187 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 4068 nodes · 11766 edges · 167 communities (154 shown, 13 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 400 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `014e4db5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sim_capa4.py
- autoDisponible
- PopComunidad.svelte
- desglose.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- Defectos.svelte
- pila.worker.ts
- core/index.ts
- juego.svelte.ts
- ayudas.svelte.ts
- Red.svelte
- Instalar.svelte
- Elementos.svelte
- recompensas.test.ts
- Estratos.svelte
- PilaVisual
- escalado.test.ts
- play
- pantallas/Colapso.svelte
- capturas-2.0.mjs
- clips.ts
- Automatizacion.svelte
- miniPilas.ts
- formulas.ts
- Prompts 2 a 11
- Escarcha.svelte
- EstratosLienzo
- Estrella
- Logros.svelte
- estratosLienzo.ts
- bifurcaciones.test.ts
- Estadisticas.svelte
- capa4_sim.test.ts
- Fuego
- Tabla.svelte
- escarcha_reliquias.test.ts
- Progreso
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- Lienzo
- capa2/defectos.ts
- Pila.svelte
- json
- Capa 2 · Bucle, producción y balance
- ayudaCapas.ts
- relicario.test.ts
- lamina/Colapso.svelte
- motorPagina.ts
- sim_capa2.py
- historial.ts
- ComoFunciona.svelte
- Relicario.svelte
- probe.py
- Temple.svelte
- capa3/fuego.ts
- tick
- ref_node_child_process
- relicario.test.ts
- relicario.ts
- RelicarioResumen.svelte
- color.ts
- abierto
- capturas-itch.mjs
- compresion.md
- banda
- densidad
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- State
- anillo3.test.ts
- package.json
- strings/index.ts
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- Vacio.svelte
- compilerOptions
- en.ts
- capturas-temple.mjs
- medir-destellos.mjs
- redCaras.ts
- Player
- MiniPila.svelte
- iconos.mjs
- capturas-defectos.mjs
- capturas-estratos.mjs
- capturas-motor-ficha.mjs
- capturas-parche.mjs
- Pulido de la Capa 3 · Principios
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- ayuda
- medir-capa3.mjs
- Arena
- Debug.svelte
- mantener
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- Ritmo, balance e implementación
- capturas-visual.mjs
- cursores.mjs
- beta.test.ts
- capturas-ios-app.mjs
- partida50.mjs
- geometrias_capa4.mjs
- estadoInicial
- formato
- apretarNodo
- arco
- Pulido · Ritmo nuevo (10–12 h activas)
- capa3/fuego.ts
- Histograma.svelte
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- mover1
- Vigia
- Temperatura, Motor de Brasas y reparto del calor
- fraccionAngulo
- textos-2.0.py
- medir-estratos.mjs
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- linea_base.test.ts
- Índice de la documentación
- Jugador
- Jugador
- seleccion.test.ts
- limite.ts
- Capa 1 · Interfaz de la Arena
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- resumen.ts
- motor_requisito.test.ts
- capturas-capa3.mjs
- Ritmo, balance e implementación
- Capa 2 · Defectos
- Capa 1 · La pila (física y pila visual)
- Capa 2 · Estratos
- comprobar.sh
- src_core_index_defectos
- Colaborar en Avalancha
- leerLog10
- flujo
- Sí
- cristal.ts
- rgbT
- linea
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- INDICE.md
- memoria
- README.md
- Pulido · El mapa: cómo se entrelaza todo
- estratos.ts
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- Pulido · Bifurcaciones fuego o hielo
- App.svelte
- arquitectura.md

## God Nodes (most connected - your core abstractions)
1. `estadoInicial()` - 113 edges
2. `State` - 111 edges
3. `tick()` - 91 edges
4. `deserializar()` - 86 edges
5. `vitest` - 83 edges
6. `break_infinity.js` - 78 edges
7. `jugar2()` - 71 edges
8. `formato()` - 70 edges
9. `txt` - 61 edges
10. `CFG1` - 59 edges

## Surprising Connections (you probably didn't know these)
- `Cómo está hecho (prompt 5, beta)` --references--> `fundir_nucleo()`  [INFERRED]
  docs/capa4/tabla_periodica.md → balance/sim_capa4.py
- `PWA (`public/manifest.webmanifest`)` --references--> `esMovil()`  [INFERRED]
  docs/general/distribucion.md → src/instalar.svelte.ts
- `Qué es` --references--> `finCapa2()`  [INFERRED]
  docs/capa2/bucle_y_balance.md → src/capas/capa2/infinito.ts
- `Fase 11 (auditoría)` --references--> `densidadFuego()`  [INFERRED]
  docs/capa3/temperatura_motor.md → src/capas/capa3/fuego.ts
- `La estrella (`render/estrella.ts`, WebGL2)` --references--> `cuerpoNegro()`  [INFERRED]
  docs/capa4/arte.md → src/capas/capa4/render/color.ts

## Import Cycles
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 2-file cycle: `src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa2/estratos.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/relicario.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/relicario.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 5-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`

## Communities (167 total, 13 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.05
Nodes (38): ablandar(), acomodar(), bot_vacio(), brasas(), buy_casc(), buy_mut(), cargar(), chequear() (+30 more)

### Community 1 - "autoDisponible"
Cohesion: 0.08
Nodes (28): Automatización (de todo el juego), Panel, Qué se desbloquea, autoDisponible(), encenderTodo(), Automat, AUTOS, AUTOS_BETA (+20 more)

### Community 2 - "PopComunidad.svelte"
Cohesion: 0.11
Nodes (26): finCapa2(), DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, AvisoComunidad, avisoVacio() (+18 more)

### Community 3 - "desglose.ts"
Cohesion: 0.17
Nodes (38): anillos(), cascadaC(), cascadaEf(), Exp, multAnillos(), multCascada(), multColor(), mutEf() (+30 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.04
Nodes (50): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+42 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (46): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+38 more)

### Community 7 - "Defectos.svelte"
Cohesion: 0.07
Nodes (43): cargaHecha(), CARGAS, cargasAbiertas(), completo(), DefectoId, DEFECTOS, falta(), puedeEntrar() (+35 more)

### Community 8 - "pila.worker.ts"
Cohesion: 0.07
Nodes (26): adentro, bin, fotos, granos, pila, radio, TAMANOS, Grilla (+18 more)

### Community 9 - "core/index.ts"
Cohesion: 0.04
Nodes (71): 2. Deuda conocida (por gravedad), Versiones y migraciones (refactor-escalable), Receta: agregar una capa (Capa N), break_infinity.js, vitest, brasasEsquirlaFuego(), ignicion(), tVieja() (+63 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.04
Nodes (73): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Guías, Momentos, Navegación, MarcaBeta, instantanea() (+65 more)

### Community 11 - "ayudas.svelte.ts"
Cohesion: 0.19
Nodes (19): Las liberaciones (se abren en momentos distintos), ultimaCompresion(), umbralLog10(), caudal(), ayudaComprimir(), ayudaDensidad(), ayudaEnergia(), ayudaItem() (+11 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (47): ancho, ARG_FUEGO, ARG_HIELO, arrastro, bifurca, caja, centro, COLORES (+39 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.06
Nodes (47): exportar(), enApp(), enIframe, esMovil(), EventoInstalar, instalar, leer(), marcarOfrecida() (+39 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (53): acercar(), anchoTira, arrastrar(), arrastro, comprar(), dedos, derecho(), e (+45 more)

### Community 15 - "recompensas.test.ts"
Cohesion: 0.11
Nodes (29): umbralDe(), CFG1, costoAbrirLog10(), costoMejora(), costoMejoraLog10(), ESTRATOS, mejorarEstrato(), mejorarEstratosSolo() (+21 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.06
Nodes (53): Implementado (fase 8, 2026-12-01), Pulido · Defectos con giro, En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), opticaCargas(), abierto, abrePieza(), AUTOS_ESTRATOS, canvas (+45 more)

### Community 17 - "PilaVisual"
Cohesion: 0.08
Nodes (3): Respuesta, PilaVisual, C

### Community 18 - "escalado.test.ts"
Cohesion: 0.07
Nodes (34): Hecho (2026-11-30, rama `julian/hitos-fundicion`), CFG3, Config3, fundir(), arranqueHitos(), cristalesHito(), Hito, HITOS (+26 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (13): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+5 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.05
Nodes (41): A, abierta, alto, ANCHO, brillo, colapsoDe(), da(), DECADAS (+33 more)

### Community 21 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 22 - "clips.ts"
Cohesion: 0.14
Nodes (21): BRILLO, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer(), correr() (+13 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.08
Nodes (18): MODOS, Cantidad, activa, CANTIDADES, COLOR, columnas, HITO_DE, pestanas (+10 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.06
Nodes (47): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, Toma, ALTURA_DE_COLOR (+39 more)

### Community 25 - "formulas.ts"
Cohesion: 0.07
Nodes (61): Cómo quedó (fase 6, beta), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva(), expCascada, expCaudal (+53 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.06
Nodes (58): DEFECTOS_11, costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), deshielo(), escarchaEterna(), esquirlasAlRomper() (+50 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 30 - "Logros.svelte"
Cohesion: 0.03
Nodes (89): ANILLO3, ESCENAS, paletaBase(), COLORES_DALTONISMO, EFECTOS, FONDOS, MARCOS, PALETAS (+81 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (25): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+17 more)

### Community 32 - "bifurcaciones.test.ts"
Cohesion: 0.13
Nodes (25): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada(), ecoFrio() (+17 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.07
Nodes (27): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+19 more)

### Community 34 - "capa4_sim.test.ts"
Cohesion: 0.07
Nodes (54): colapsar(), colapsoAutoListo(), compresionNucleo(), masaAlColapsar(), masaColapso(), proximoColapso(), puedeColapsar(), tNucleo() (+46 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.09
Nodes (32): e, ELEMENTOS, foto, fuertes, gris(), grupo(), LLAMA, nh (+24 more)

### Community 37 - "escarcha_reliquias.test.ts"
Cohesion: 0.18
Nodes (8): MEJORAS_ESCARCHA, redConFuego(), caliente(), conFuego(), desde(), i0, MARCA, Ref

### Community 38 - "Progreso"
Cohesion: 0.09
Nodes (23): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, 2026-11-30, Antes (+15 more)

### Community 39 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 41 - "capa2/defectos.ts"
Cohesion: 0.07
Nodes (36): En el juego (fase 8, 2026-11-26, solo en la beta), energiaPorGrano(), abierto(), cargaActual(), cargas1(), cargasCompletas(), cascadaCExtra(), cascadaX() (+28 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.06
Nodes (38): bajar(), cajaAlto, cajaAncho, comp, cuadro(), dedos, distancia(), Efecto (+30 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.11
Nodes (14): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+6 more)

### Community 45 - "ayudaCapas.ts"
Cohesion: 0.05
Nodes (34): POR_MEMORIA, Config1, Curva, MUTACIONES, ItemId, COMPRAS_ESQUIRLAS, etapaMotor(), MEJORAS_HORNO (+26 more)

### Community 46 - "relicario.test.ts"
Cohesion: 0.14
Nodes (11): ambar(), conFoto(), elegirSola(), inventarioLleno(), tipoAutomatico(), Regla, entre(), marca() (+3 more)

### Community 47 - "lamina/Colapso.svelte"
Cohesion: 0.05
Nodes (46): A, EJ, foto, g(), gana, H, largo(), MARCAS (+38 more)

### Community 48 - "motorPagina.ts"
Cohesion: 0.09
Nodes (45): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Pulido · Calor de la pila, dos temperaturas y Temple, En el juego (2026-12-01), cicloCargas() (+37 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (18): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic() (+10 more)

### Community 50 - "historial.ts"
Cohesion: 0.26
Nodes (12): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+4 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.08
Nodes (23): CapaAyuda, entrada(), ACENTO, actual, avalanchas, caja, capa, costoAnillo() (+15 more)

### Community 52 - "Relicario.svelte"
Cohesion: 0.07
Nodes (32): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+24 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "Temple.svelte"
Cohesion: 0.18
Nodes (11): cambiarModo(), puedeEnfriar(), { chico = false }, enf, f, modo(), puede, s (+3 more)

### Community 55 - "capa3/fuego.ts"
Cohesion: 0.07
Nodes (60): Cómo quedó el Escalado (fase 9, solo en la beta), Cómo quedó (fase 3, solo en la beta), Pulido · Las Brasas, de nuevo, Cómo quedó (fase 3, beta), precioLog10(), reglaCalor(), memoria(), nivelRed() (+52 more)

### Community 56 - "tick"
Cohesion: 0.08
Nodes (62): Progreso fuera de línea (las dos capas), autoActivo(), comprimir(), puedeComprimir(), congelada(), enInfinito(), GRANOS_MAX, INFINITO (+54 more)

### Community 57 - "ref_node_child_process"
Cohesion: 0.14
Nodes (10): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+2 more)

### Community 58 - "relicario.test.ts"
Cohesion: 0.13
Nodes (21): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`) (+13 more)

### Community 59 - "relicario.ts"
Cohesion: 0.19
Nodes (28): Inventario, Cómo quedó (fase 7, beta), pulirSel(), acomodar(), casilleros(), conRel(), costoPulido(), costoPulidoLog10() (+20 more)

### Community 60 - "RelicarioResumen.svelte"
Cohesion: 0.10
Nodes (18): grado(), color(), COLORES, filas, grado(), guardadas, inventario, lava (+10 more)

### Community 61 - "color.ts"
Cohesion: 0.28
Nodes (13): gris, aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro() (+5 more)

### Community 62 - "abierto"
Cohesion: 0.47
Nodes (6): bajoHielo(), oculto(), vistas, abierto(), escarchaAbierta(), requisitoRed()

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "compresion.md"
Cohesion: 0.15
Nodes (8): Logros que son progresión (todas las capas), Reglas, Tipos de recompensa, Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 65 - "banda"
Cohesion: 0.24
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 66 - "densidad"
Cohesion: 0.22
Nodes (13): Cómo quedó la Temperatura (fase 3, beta), densidad(), brilloEscarcha(), tipAporte(), tipAporte(), densidadRed(), densidadFuego(), cambios() (+5 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "State"
Cohesion: 0.08
Nodes (33): Cómo quedó (fase 1A, para todos, sin la marca de beta), MutId, CFG2, Config2, Defecto, MejoraEstrato, CENTRO, comprarRed() (+25 more)

### Community 70 - "anillo3.test.ts"
Cohesion: 0.14
Nodes (16): totales, huecos, totales, efectoTipo(), equipadas(), espacios(), lava(), mejorNivel() (+8 more)

### Community 71 - "package.json"
Cohesion: 0.07
Nodes (32): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+24 more)

### Community 72 - "strings/index.ts"
Cohesion: 0.04
Nodes (60): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), svelte, MARCAS, max (+52 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.08
Nodes (18): errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], enIgnicion(), fallas, MITAD, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_colapso', solo] (+10 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "Vacio.svelte"
Cohesion: 0.09
Nodes (19): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, bien, foto (+11 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 78 - "en.ts"
Cohesion: 0.17
Nodes (3): MecTxt, N, NodoTxt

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
Nodes (5): bonos(), Bonos, por(), Player, Fuego

### Community 83 - "MiniPila.svelte"
Cohesion: 0.19
Nodes (15): COLOR_CSS, activas, caidos, clic(), cola, derrumbar(), derrumbes, encolar() (+7 more)

### Community 84 - "iconos.mjs"
Cohesion: 0.29
Nodes (6): cdp(), edge, ev(), ICONOS, pend, ws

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

### Community 89 - "Pulido de la Capa 3 · Principios"
Cohesion: 0.50
Nodes (3): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar

### Community 90 - "mantener.test.ts"
Cohesion: 0.16
Nodes (13): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos, compraGrande(), DOBLE_MS, espera() (+5 more)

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

### Community 95 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "Arena"
Cohesion: 0.19
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 98 - "Debug.svelte"
Cohesion: 0.20
Nodes (8): IDS, finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos, saltar()

### Community 99 - "mantener"
Cohesion: 0.36
Nodes (5): mantener(), cortar(), down(), move(), paso()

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
Cohesion: 0.40
Nodes (5): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.10
Nodes (17): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+9 more)

### Community 106 - "beta.test.ts"
Cohesion: 0.06
Nodes (48): Puerta de la beta (fase 1B), Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Almacen, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA (+40 more)

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (6): correr(), DIAG, GEO, hex(), RECTOS, xy()

### Community 110 - "estadoInicial"
Cohesion: 0.17
Nodes (15): Capa, CAPAS, Clave, NUCLEO, Clave, conservadas(), permanentes(), Prestigio (+7 more)

### Community 111 - "formato"
Cohesion: 0.12
Nodes (27): Moneda, Via, corre(), cuanto(), monedas, mueve, ritmo(), s (+19 more)

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 115 - "capa3/fuego.ts"
Cohesion: 0.24
Nodes (17): Cómo quedó el Motor (fase 4, beta), abiertos(), desenrollar(), elegirReparto(), moverBorde(), partes(), ponerBorde(), ponerParte() (+9 more)

### Community 116 - "Histograma.svelte"
Cohesion: 0.18
Nodes (7): POR_DECADA, AV, { avalanchas }, casillas, recta, xMax, yMax

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "sonido.ts"
Cohesion: 0.17
Nodes (28): comprar(), abrir(), ACORDES, aplicarVolumen(), arenita(), avalancha(), azar(), campana() (+20 more)

### Community 120 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 121 - "Vigia"
Cohesion: 0.21
Nodes (4): capicua(), num(), Vigia, volviste()

### Community 122 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.33
Nodes (6): El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 123 - "fraccionAngulo"
Cohesion: 0.29
Nodes (6): fraccionAngulo(), fraccion(), lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 124 - "textos-2.0.py"
Cohesion: 0.24
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 125 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.22
Nodes (7): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "linea_base.test.ts"
Cohesion: 0.14
Nodes (8): fnv(), huella(), nodo, ordenar(), PARTIDAS, prestigios(), resumen(), sinCapa4()

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 132 - "seleccion.test.ts"
Cohesion: 0.29
Nodes (4): gota(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 134 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.25
Nodes (8): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Revelado progresivo (`revelado` en config), Tienda, e()

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.25
Nodes (7): Cómo quedó en el juego, Dos temperaturas, El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible, colapso()

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "resumen.ts"
Cohesion: 0.07
Nodes (35): colorLluvia, dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), alCuerpo(), { arena = false } (+27 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.70
Nodes (3): COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "capturas-capa3.mjs"
Cohesion: 0.33
Nodes (5): abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.18
Nodes (9): Lo que da el simulador (2026-12-23), Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas), Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior) (+1 more)

### Community 142 - "Capa 2 · Defectos"
Cohesion: 0.33
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 143 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.40
Nodes (4): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual

### Community 144 - "Capa 2 · Estratos"
Cohesion: 0.40
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "src_core_index_defectos"
Cohesion: 0.36
Nodes (7): Cuándo y cómo, migrarRelicario(), leerRelicario(), ent(), foto(), leer(), vacia()

### Community 149 - "flujo"
Cohesion: 0.18
Nodes (19): En el código (fase 5, solo en la beta), Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), Fase 9 (beta), La Red de fuego, cristalesPorSegundo(), hitoCristales() (+11 more)

### Community 150 - "Sí"
Cohesion: 0.11
Nodes (17): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+9 more)

### Community 152 - "rgbT"
Cohesion: 0.67
Nodes (3): colorT(), PALETA, rgbT()

### Community 153 - "linea"
Cohesion: 0.67
Nodes (3): ex(), ey(), linea

### Community 156 - "INDICE.md"
Cohesion: 0.11
Nodes (14): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Antes de empezar: migración de partidas (+6 more)

### Community 160 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 161 - "estratos.ts"
Cohesion: 0.16
Nodes (26): Cómo quedó la Ignición (fase 10, solo en la beta), Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3), abrirEstrato(), abrirLlenos(), costoAbrir() (+18 more)

### Community 162 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 163 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.40
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 165 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 177 - "App.svelte"
Cohesion: 0.07
Nodes (25): escucharInstalacion(), alInf, alta, arrastre, comp, conFundir, def, entrando (+17 more)

### Community 178 - "arquitectura.md"
Cohesion: 0.13
Nodes (11): 1. Mapa, 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad (+3 more)

## Knowledge Gaps
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `autoDisponible`, `PopComunidad.svelte`, `desglose.ts`, `Defectos.svelte`, `pila.worker.ts`, `Elementos.svelte`, `recompensas.test.ts`, `escalado.test.ts`, `miniPilas.ts`, `formulas.ts`, `Logros.svelte`, `estratosLienzo.ts`, `bifurcaciones.test.ts`, `capa4_sim.test.ts`, `escarcha_reliquias.test.ts`, `capa2/defectos.ts`, `ayudaCapas.ts`, `relicario.test.ts`, `lamina/Colapso.svelte`, `motorPagina.ts`, `historial.ts`, `capa3/fuego.ts`, `tick`, `ref_node_child_process`, `relicario.test.ts`, `color.ts`, `State`, `anillo3.test.ts`, `package.json`, `motorFuego.ts`, `mantener.test.ts`, `beta.test.ts`, `estadoInicial`, `rafaga.test.ts`, `botones_capa.test.ts`, `linea_base.test.ts`, `seleccion.test.ts`, `limite.ts`, `resumen.ts`, `motor_requisito.test.ts`, `leerLog10`, `App.svelte`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.054563492063492064 - nodes in this community are weakly interconnected._
- **Why does `autoDisponible()` connect `autoDisponible` to `desglose.ts`, `core/index.ts`, `juego.svelte.ts`, `recompensas.test.ts`, `Estratos.svelte`, `escalado.test.ts`, `formulas.ts`, `capa4_sim.test.ts`, `escarcha_reliquias.test.ts`, `motorPagina.ts`, `ComoFunciona.svelte`, `capa3/fuego.ts`, `tick`, `State`, `strings/index.ts`, `estratos.ts`, `App.svelte`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `autoDisponible` be split into smaller, more focused modules?**
  _Cohesion score 0.07807807807807808 - nodes in this community are weakly interconnected._
- **Why does `break_infinity.js` connect `core/index.ts` to `autoDisponible`, `desglose.ts`, `Defectos.svelte`, `ayudas.svelte.ts`, `recompensas.test.ts`, `Estratos.svelte`, `escalado.test.ts`, `pantallas/Colapso.svelte`, `Automatizacion.svelte`, `formulas.ts`, `Escarcha.svelte`, `Logros.svelte`, `bifurcaciones.test.ts`, `Estadisticas.svelte`, `capa4_sim.test.ts`, `escarcha_reliquias.test.ts`, `capa2/defectos.ts`, `ayudaCapas.ts`, `relicario.test.ts`, `lamina/Colapso.svelte`, `motorPagina.ts`, `historial.ts`, `ComoFunciona.svelte`, `capa3/fuego.ts`, `tick`, `State`, `anillo3.test.ts`, `package.json`, `mantener.test.ts`, `Debug.svelte`, `beta.test.ts`, `formato`, `linea_base.test.ts`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._