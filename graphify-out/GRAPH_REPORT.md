# Graph Report - Avalancha  (2026-12-24)

## Corpus Check
- 446 files · ~499,171 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .bin 5, (none) 3)

## Summary
- 4778 nodes · 14205 edges · 182 communities (167 shown, 15 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 456 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e544f019`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sim_capa4.py
- pantallas/Vacio.svelte
- PopComunidad.svelte
- desglose.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- balance_capa3.test.ts
- pila.worker.ts
- motorPagina.ts
- juego.svelte.ts
- relicario.ts
- Red.svelte
- Instalar.svelte
- Elementos.svelte
- en.ts
- motorPagina.ts
- PilaVisual
- State
- play
- pantallas/Colapso.svelte
- capturas-2.0.mjs
- clips.ts
- Automatizacion.svelte
- miniPilas.ts
- Tienda.svelte
- Prompts 2 a 11
- Escarcha.svelte
- EstratosLienzo
- Estrella
- Logros.svelte
- estratosLienzo.ts
- State
- Estadisticas.svelte
- capa4_sim.test.ts
- Fuego
- Tabla.svelte
- formato
- nebulosa.ts
- Planetas.svelte
- Lienzo
- formulas.ts
- Pila.svelte
- json
- Capa 2 · Bucle, producción y balance
- State
- gl.ts
- crearEstrella
- grillas.ts
- sim_capa2.py
- recompensas.test.ts
- ComoFunciona.svelte
- PaseItch.svelte
- probe.py
- beta.test.ts
- Estratos.svelte
- capa3/fuego.ts
- capa4_sistemas.test.ts
- Relicario.svelte
- tick
- nivelRed
- cielo.svelte.ts
- Arena
- capturas-itch.mjs
- INDICE.md
- banda
- lamina/Colapso.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- estadoInicial
- pilaVisual.ts
- package.json
- strings/index.ts
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- partida50.mjs
- compilerOptions
- capa4_criticalidad.test.ts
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
- deserializar
- apretarNodo
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Conexiones.svelte
- medir-capa3.mjs
- motor.test.ts
- Criticalidad.svelte
- RelicarioResumen.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- Ritmo, balance e implementación
- Lamina.svelte
- cursores.mjs
- relicario_engarces.test.ts
- capturas-visual.mjs
- relicario.test.ts
- geometrias_capa4.mjs
- reinicios.ts
- Progreso
- limpieza.test.ts
- arco
- estratos.ts
- abiertos
- fotos.ts
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- hitos_fundicion.test.ts
- capturas-ios-app.mjs
- Debug.svelte
- fraccionAngulo
- textos-2.0.py
- medir-estratos.mjs
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- core/index.ts
- Índice de la documentación
- Jugador
- Jugador
- seleccion.test.ts
- limite.ts
- Geometria
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- resumen.ts
- motor_requisito.test.ts
- medir-rendimiento.mjs
- Ritmo, balance e implementación
- mover1
- Pulido · Calor de la pila, dos temperaturas y Temple
- Avalancha — instrucciones para Claude Code
- comprobar.sh
- estadisticasAnonimas.ts
- Colaborar en Avalancha
- guardado.ts
- tick.ts
- Sí
- cristal.ts
- Capa 2 · Estratos
- hitos_autocompradores.md
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Escalado e Ignición
- ayuda
- README.md
- formatoMult
- Capa 2 · Red
- Temperatura, Motor de Brasas y reparto del calor
- Pulido · Ritmo nuevo (10–12 h activas)
- Nucleosíntesis: la tabla periódica
- capturas-capa2.mjs
- bifurcaciones.test.ts
- mantener.test.ts
- .vestir
- constelacion.ts
- Capa 2 · Defectos
- Capa 1 · La pila (física y pila visual)
- Capa 2 · Escarcha
- cristalizacion.ts
- Capa 2 · Interfaz de Cristalización
- espacio_tiempo.md
- App.svelte
- Avalancha — Capa 4: Vacío (diseño)
- planetas.md
- anillo3.test.ts
- Rendimiento y batería

## God Nodes (most connected - your core abstractions)
1. `State` - 137 edges
2. `estadoInicial()` - 122 edges
3. `tick()` - 106 edges
4. `deserializar()` - 96 edges
5. `vitest` - 88 edges
6. `break_infinity.js` - 85 edges
7. `formato()` - 78 edges
8. `jugar2()` - 71 edges
9. `txt` - 69 edges
10. `formatoMult()` - 67 edges

## Surprising Connections (you probably didn't know these)
- `Cómo está hecho (prompt 5, beta)` --references--> `fundir_nucleo()`  [INFERRED]
  docs/capa4/tabla_periodica.md → balance/sim_capa4.py
- `Puñado` --references--> `punado()`  [INFERRED]
  docs/capa1/economia.md → src/core/tick.ts
- `En el juego (prompt 8, detrás de la beta)` --references--> `geoPila()`  [INFERRED]
  docs/capa4/vacio_pi.md → src/ui/juego.svelte.ts
- `Fase 11 (auditoría)` --references--> `densidadFuego()`  [INFERRED]
  docs/capa3/temperatura_motor.md → src/capas/capa3/fuego.ts
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py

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

## Communities (182 total, 15 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.04
Nodes (53): addlog(), ablandar(), acomodar(), avanzar_gigantes(), bot_anti(), bot_vacio(), brasas(), brasas_eco() (+45 more)

### Community 1 - "pantallas/Vacio.svelte"
Cohesion: 0.06
Nodes (73): altoPanel, altoPi, comprar(), cruzar(), dentro, e10(), efectoAdentro, efectoVacio (+65 more)

### Community 2 - "PopComunidad.svelte"
Cohesion: 0.26
Nodes (13): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+5 more)

### Community 3 - "desglose.ts"
Cohesion: 0.14
Nodes (40): anillos(), cascadaC(), cascadaEf(), caudal(), multAnillos(), multCascada(), multColor(), mutEf() (+32 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (53): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+45 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (46): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+38 more)

### Community 7 - "balance_capa3.test.ts"
Cohesion: 0.03
Nodes (73): 2026-11-30, Estado (2026-12-24), cargaActual(), cargaHecha(), CARGAS, cargasAbiertas(), completo(), DefectoId (+65 more)

### Community 8 - "pila.worker.ts"
Cohesion: 0.11
Nodes (13): adentro, bin, fotos, granos, pila, radio, TAMANOS, LOTE (+5 more)

### Community 9 - "motorPagina.ts"
Cohesion: 0.09
Nodes (45): En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), enfriandoEf(), cristalesPorSegundo(), hitoCristales(), templeAlInfinito(), calentar() (+37 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.05
Nodes (55): Guías, Cómo quedó la Ignición (fase 10, solo en la beta), Reglas vigentes, entrar(), MarcaBeta, avisoActivo(), uiMs(), a (+47 more)

### Community 11 - "relicario.ts"
Cohesion: 0.20
Nodes (24): acomodar(), ambar(), casilleros(), conFoto(), conRel(), disolver(), elegir(), elegirSola() (+16 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (54): ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, arrastro, bifurca, caja, centro (+46 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.06
Nodes (40): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), enApp(), enIframe (+32 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (55): acercar(), anchoTira, arrastrar(), arrastro, comprar(), da, dedos, derecho() (+47 more)

### Community 15 - "en.ts"
Cohesion: 0.08
Nodes (17): POR_MEMORIA, requisitoSector(), en, es, MecTxt, N, NodoTxt, Entrada (+9 more)

### Community 16 - "motorPagina.ts"
Cohesion: 0.09
Nodes (33): Implementado (fase 8, 2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), precioLog10(), opticaCargas(), calor(), costoHornoLog10(), costoRefrigeranteLog10(), lupaSola() (+25 more)

### Community 17 - "PilaVisual"
Cohesion: 0.06
Nodes (5): Dibujo, Respuesta, PilaVisual, celdasLlena(), C

### Community 18 - "State"
Cohesion: 0.05
Nodes (60): Iconos y paneles, pulso, avanzarEspacio(), costoEspacio(), hayMejoraEspacio(), mejorarEspacio(), MEJORAS_ESPACIO, puedeEspacio() (+52 more)

### Community 19 - "play"
Cohesion: 0.07
Nodes (19): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+11 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.06
Nodes (40): CANALES, A, abierta, alto, ANCHO, brillo, da(), exponente() (+32 more)

### Community 21 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 22 - "clips.ts"
Cohesion: 0.15
Nodes (20): BRILLO, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer(), correr() (+12 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.04
Nodes (46): Automatización (de todo el juego), Panel, Qué se desbloquea, Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), autoDisponible(), encenderTodo() (+38 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.07
Nodes (38): desdeFoto(), ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar() (+30 more)

### Community 25 - "Tienda.svelte"
Cohesion: 0.07
Nodes (55): Cómo quedó (fase 6, beta), MUTACIONES, limiteCascada(), limiteMutacion(), maxMutacion(), abierta(), automatica(), cerrada (+47 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.04
Nodes (74): Cómo quedó (fase 7, beta), cascadaCExtra(), colorSX(), DEFECTOS_11, densidadExtra(), recExp(), costoMejoraEscarcha(), costoMejoraEscarchaLog10() (+66 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.18
Nodes (3): Banda, EstratosLienzo, rgb()

### Community 30 - "Logros.svelte"
Cohesion: 0.03
Nodes (91): ANILLO3, COLORES_DALTONISMO, EFECTOS, FONDOS, MARCOS, PALETAS, REDES, capasAyuda() (+83 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (26): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+18 more)

### Community 32 - "State"
Cohesion: 0.13
Nodes (29): MutId, PiezaOptica, Linea, Canal, CFG4, Config4, Efecto, Empuje (+21 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (31): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+23 more)

### Community 34 - "capa4_sim.test.ts"
Cohesion: 0.08
Nodes (36): colapsar(), colapsoAutoListo(), compresionNucleo(), masaAlColapsar(), masaColapso(), proximoColapso(), puedeColapsar(), tNucleo() (+28 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.12
Nodes (18): e, ELEMENTOS, foto, fuertes, gris(), grupo(), LLAMA, nh (+10 more)

### Community 37 - "formato"
Cohesion: 0.09
Nodes (30): Moneda, Via, corre(), cuanto(), monedas, mueve, ritmo(), s (+22 more)

### Community 38 - "nebulosa.ts"
Cohesion: 0.19
Nodes (17): CompraNebulosa, comprarNebulosa(), costoNebulosaLog10(), esPieza(), hayNebulosa(), hayTelescopio(), MEJORAS_NEBULOSA, nebulosaProximamente() (+9 more)

### Community 39 - "Planetas.svelte"
Cohesion: 0.04
Nodes (72): polvo(), alcance, alineacion(), w(), alto, ang, arrastra, arrastrar() (+64 more)

### Community 41 - "formulas.ts"
Cohesion: 0.11
Nodes (30): costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva(), energiaPorGrano(), Exp, expCascada (+22 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.05
Nodes (42): bajar(), cajaAlto, cajaAncho, colorLluvia, comp, dedos, dibujarMarco(), distancia() (+34 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 45 - "State"
Cohesion: 0.16
Nodes (8): Problemas conocidos, capicua(), contadoresVacios(), monocromo(), num(), transicion(), Vigia, vigia()

### Community 46 - "gl.ts"
Cohesion: 0.12
Nodes (24): nube, crear(), dibujarEspectro(), Linea, MAX, xDeOnda(), calentar(), compilar() (+16 more)

### Community 47 - "crearEstrella"
Cohesion: 0.11
Nodes (20): pintar, nucleo, bien, foto, GEOMETRIAS, H, pintar, R (+12 more)

### Community 48 - "grillas.ts"
Cohesion: 0.15
Nodes (19): celdaEn(), celdaRadial(), DIAG, distancia(), donde(), duena(), enAnillo(), GEOMETRIAS (+11 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.08
Nodes (17): Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic(), play_arena() (+9 more)

### Community 50 - "recompensas.test.ts"
Cohesion: 0.05
Nodes (19): NIVEL_MAX_RED, precioFuego(), { chico = false }, enf, f, n2(), puede, s (+11 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.08
Nodes (29): baseAnillo(), brilloEscarcha(), ordenesQ(), tipAporte(), entrada(), ACENTO, actual, avalanchas (+21 more)

### Community 52 - "PaseItch.svelte"
Cohesion: 0.08
Nodes (38): exportar(), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv() (+30 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "beta.test.ts"
Cohesion: 0.11
Nodes (28): Puerta de la beta (fase 1B), Receta: agregar una capa (Capa N), entrarCapa4(), codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo(), leerAntesDeBeta() (+20 more)

### Community 55 - "Estratos.svelte"
Cohesion: 0.06
Nodes (35): abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel(), conPieza() (+27 more)

### Community 56 - "capa3/fuego.ts"
Cohesion: 0.06
Nodes (59): En el juego (fase 8, 2026-11-26, solo en la beta), Cómo quedó el Escalado (fase 9, solo en la beta), En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, Cómo quedó (fase 3, beta), Fase 9 (beta), Cómo quedó el Motor (fase 4, beta), cargasCompletas() (+51 more)

### Community 57 - "capa4_sistemas.test.ts"
Cohesion: 0.21
Nodes (12): comprarEstelar(), costoEstelar(), elegirTipo(), estelarProximamente(), hayEstelar(), puedeComprarEstelar(), tieneEstelar(), LINEA_DE_COLOR (+4 more)

### Community 58 - "Relicario.svelte"
Cohesion: 0.07
Nodes (29): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+21 more)

### Community 59 - "tick"
Cohesion: 0.10
Nodes (47): Las liberaciones (se abren en momentos distintos), Refactor y Graphify, comprimir(), puedeComprimir(), ultimaCompresion(), umbralLog10(), enInfinito(), enDefecto() (+39 more)

### Community 60 - "nivelRed"
Cohesion: 0.27
Nodes (14): bajoHielo(), comprar(), oculto(), vistas, abierto(), compraGrande(), comprarRed(), comprarRedSolo() (+6 more)

### Community 61 - "cielo.svelte.ts"
Cohesion: 0.14
Nodes (26): alCuerpo(), { T, titulo, tabla, si, no, aceptar, cerrar, error = '' }, aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css() (+18 more)

### Community 62 - "Arena"
Cohesion: 0.17
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "INDICE.md"
Cohesion: 0.16
Nodes (4): Logros que son progresión (todas las capas), Reglas, Tipos de recompensa, Arquitectura

### Community 65 - "banda"
Cohesion: 0.21
Nodes (6): armarMuro(), banda(), capacidad(), Embudo, esPoro(), caja()

### Community 66 - "lamina/Colapso.svelte"
Cohesion: 0.07
Nodes (28): A, EJ, foto, g(), gana, H, largo(), MARCAS (+20 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "estadoInicial"
Cohesion: 0.09
Nodes (27): limitarTermostato(), TIPOS_ESTRELLA, ceros(), estadoInicial(), porPlaneta(), deDec(), ent(), pos() (+19 more)

### Community 70 - "pilaVisual.ts"
Cohesion: 0.13
Nodes (20): U_GEO, UBICAR, BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes (+12 more)

### Community 71 - "package.json"
Cohesion: 0.08
Nodes (28): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+20 more)

### Community 72 - "strings/index.ts"
Cohesion: 0.04
Nodes (60): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), irA(), MARCAS, max, s, teq, lista, hayTermo (+52 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.05
Nodes (32): playwright-core, abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS, errores, tomas (+24 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals (+8 more)

### Community 78 - "capa4_criticalidad.test.ts"
Cohesion: 0.10
Nodes (39): autoActivo(), antiarenaSola(), brasasRebobinar(), hayAntiarena(), implosionar(), puedeImplosionar(), puedeRebobinar(), rebobinar() (+31 more)

### Community 79 - "capturas-temple.mjs"
Cohesion: 0.18
Nodes (12): cdp(), edge, errores, ev(), foto(), fps(), pend, perfil (+4 more)

### Community 80 - "medir-destellos.mjs"
Cohesion: 0.15
Nodes (12): cdp(), cuadros, edge, errores, ESCENARIOS, ev(), pend, perfil (+4 more)

### Community 81 - "redCaras.ts"
Cohesion: 0.23
Nodes (15): brasas, lineas, ramas, vecinos(), cache, cara(), EMBLEMA, fuera() (+7 more)

### Community 82 - "Player"
Cohesion: 0.08
Nodes (5): bonos(), Bonos, por(), Player, Fuego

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

### Community 89 - "deserializar"
Cohesion: 0.13
Nodes (20): logrosConPremio(), BETA_ABIERTA, contadores(), deserializar(), leerMarca(), mismaForma(), positivo(), serializar() (+12 more)

### Community 90 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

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

### Community 95 - "Conexiones.svelte"
Cohesion: 0.11
Nodes (20): sector(), costo, s, solas, conPiel(), enCielo(), lugarPiel(), nombrePiel() (+12 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "motor.test.ts"
Cohesion: 0.12
Nodes (5): caliente(), conFuego(), MARCA, PILA_RED, vuelta()

### Community 98 - "Criticalidad.svelte"
Cohesion: 0.07
Nodes (35): cambiarPapel(), MEJORAS_CRITICALIDAD, alto, c, caja, cambiar(), DECADAS, falta (+27 more)

### Community 99 - "RelicarioResumen.svelte"
Cohesion: 0.11
Nodes (17): grado(), color(), COLORES, filas, grado(), guardadas, inventario, lava (+9 more)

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

### Community 104 - "Lamina.svelte"
Cohesion: 0.20
Nodes (6): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "relicario_engarces.test.ts"
Cohesion: 0.19
Nodes (13): totales, huecos, totales, efectoTipo(), equipadas(), lava(), mas(), nivelEngarzado() (+5 more)

### Community 107 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 108 - "relicario.test.ts"
Cohesion: 0.31
Nodes (6): engarzarSel(), desequipar(), equipar(), espacios(), Regla, lleno

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (7): correr(), DIAG, GEO, hex(), radial(), RECTOS, xy()

### Community 110 - "reinicios.ts"
Cohesion: 0.16
Nodes (15): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Capa, CAPAS, Clave (+7 more)

### Community 111 - "Progreso"
Cohesion: 0.17
Nodes (11): Antes, Capa 2 (Fuego, en beta), Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho (+3 more)

### Community 112 - "limpieza.test.ts"
Cohesion: 0.21
Nodes (12): Fusión, Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), devolverPulido(), equiparMejores(), fusionarSolas(), fusionSola(), ordenarResumen() (+4 more)

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "estratos.ts"
Cohesion: 0.10
Nodes (46): Antes de empezar: migración de partidas, Cómo quedó (fase 1A, para todos, sin la marca de beta), deshielo(), abrirEstrato(), abrirLlenos(), costoAbrir(), costoAbrirLog10(), costoMejora() (+38 more)

### Community 115 - "abiertos"
Cohesion: 0.25
Nodes (15): abiertos(), desenrollar(), moverBorde(), partes(), ponerBorde(), ponerParte(), posBorde(), actual() (+7 more)

### Community 116 - "fotos.ts"
Cohesion: 0.10
Nodes (15): nivelDe(), nuevaPila(), cargar(), libres, Pedido, pila, pilaPara(), abrirFoto() (+7 more)

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "sonido.ts"
Cohesion: 0.13
Nodes (32): cuadro(), efecto(), brillo(), enZoomMaximo(), abrir(), ACORDES, aplicarVolumen(), arenita() (+24 more)

### Community 120 - "hitos_fundicion.test.ts"
Cohesion: 0.11
Nodes (24): Hecho (2026-11-30, rama `julian/hitos-fundicion`), arranqueHitos(), Hito, HITOS, HITOS_HECHOS, LISTA_HITOS, proximoHito(), tieneHito() (+16 more)

### Community 121 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 122 - "Debug.svelte"
Cohesion: 0.11
Nodes (8): finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos, saltar(), grabacion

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
Nodes (7): Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Cómo está hecho (prompt 6, beta), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "core/index.ts"
Cohesion: 0.08
Nodes (21): break_infinity.js, vitest, maxCascada(), tVieja(), campoInvalido(), hoy(), i0, MARCA (+13 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 132 - "seleccion.test.ts"
Cohesion: 0.25
Nodes (5): gota(), LUZ_ESTRATO(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 134 - "Geometria"
Cohesion: 0.15
Nodes (7): Antiarena (Escandio), Geometria, PilaGeo, Toma, pintar, Foto, PilaViva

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
Cohesion: 0.06
Nodes (36): Cómo quedó (fase 3, solo en la beta), La Fundición, alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar (+28 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.36
Nodes (4): COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.11
Nodes (13): TIPOS, [dir, dev = 'http://localhost:5173'], srv, TIPOS, cdp(), edge, errores, espera() (+5 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.17
Nodes (10): Lo que da el simulador (2026-12-24), Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas), Cómo se juega, El Vacío y π, En el juego (prompt 8, detrás de la beta) (+2 more)

### Community 142 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 143 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.24
Nodes (7): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple, Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 144 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "estadisticasAnonimas.ts"
Cohesion: 0.16
Nodes (13): DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, ajustes, { onclick }, activas() (+5 more)

### Community 148 - "guardado.ts"
Cohesion: 0.08
Nodes (22): Almacen, COPIA_CADA_MS, COPIA_CAPA4, COPIA_TOPE, COPIAS, dec(), leerCopias(), MODELO (+14 more)

### Community 149 - "tick.ts"
Cohesion: 0.08
Nodes (53): Progreso fuera de línea (las dos capas), umbralDe(), CFG1, Config1, Curva, congelada(), INFINITO, infinitoRoto() (+45 more)

### Community 150 - "Sí"
Cohesion: 0.10
Nodes (18): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`) (+10 more)

### Community 152 - "Capa 2 · Estratos"
Cohesion: 0.33
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 153 - "hitos_autocompradores.md"
Cohesion: 0.08
Nodes (18): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Escarcha eterna (Frío con fuego), Fase 11 (auditoría), El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Cómo se abren, Nodos que se fusionan o cambian (+10 more)

### Community 156 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 157 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 159 - "formatoMult"
Cohesion: 0.15
Nodes (28): densidad(), efectoCompra(), tipCompra(), efecto(), tipAporte(), vale(), densidadRed(), ayudaComprimir() (+20 more)

### Community 160 - "Capa 2 · Red"
Cohesion: 0.40
Nodes (5): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

### Community 161 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.29
Nodes (7): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 162 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 163 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.40
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 164 - "capturas-capa2.mjs"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 165 - "bifurcaciones.test.ts"
Cohesion: 0.15
Nodes (18): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES, cambiarLado(), costoCambio(), ecoFrio() (+10 more)

### Community 166 - "mantener.test.ts"
Cohesion: 0.18
Nodes (11): DOBLE_MS, espera(), mantener(), cortar(), down(), move(), paso(), PASO_MIN_MS (+3 more)

### Community 169 - "constelacion.ts"
Cohesion: 0.29
Nodes (5): Astro, CLASES, CONSTELACION, ESTRELLA, [RA0, D0]

### Community 170 - "Capa 2 · Defectos"
Cohesion: 0.40
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 172 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.67
Nodes (3): Capa 1 · La pila (física y pila visual), Física real que sostiene la economía, Pila visual

### Community 173 - "Capa 2 · Escarcha"
Cohesion: 0.67
Nodes (3): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

### Community 174 - "cristalizacion.ts"
Cohesion: 0.09
Nodes (24): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2, Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar, Cuándo y cómo (+16 more)

### Community 175 - "Capa 2 · Interfaz de Cristalización"
Cohesion: 0.18
Nodes (10): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación, Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual (+2 more)

### Community 177 - "App.svelte"
Cohesion: 0.06
Nodes (32): svelte, escucharInstalacion(), alInf, alta, arrastre, comp, conFundir, def (+24 more)

### Community 178 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 180 - "anillo3.test.ts"
Cohesion: 0.17
Nodes (14): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Inventario, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), pulirSel(), costoPulido() (+6 more)

### Community 181 - "Rendimiento y batería"
Cohesion: 0.67
Nodes (3): Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes)

## Knowledge Gaps
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `pantallas/Vacio.svelte`, `PopComunidad.svelte`, `desglose.ts`, `balance_capa3.test.ts`, `pila.worker.ts`, `juego.svelte.ts`, `Elementos.svelte`, `en.ts`, `motorPagina.ts`, `State`, `Automatizacion.svelte`, `Tienda.svelte`, `Escarcha.svelte`, `Logros.svelte`, `estratosLienzo.ts`, `capa4_sim.test.ts`, `Planetas.svelte`, `Pila.svelte`, `grillas.ts`, `recompensas.test.ts`, `PaseItch.svelte`, `beta.test.ts`, `capa3/fuego.ts`, `capa4_sistemas.test.ts`, `tick`, `cielo.svelte.ts`, `estadoInicial`, `pilaVisual.ts`, `package.json`, `motorFuego.ts`, `capa4_criticalidad.test.ts`, `ref_node_child_process`, `deserializar`, `motor.test.ts`, `relicario_engarces.test.ts`, `relicario.test.ts`, `reinicios.ts`, `limpieza.test.ts`, `estratos.ts`, `fotos.ts`, `rafaga.test.ts`, `hitos_fundicion.test.ts`, `botones_capa.test.ts`, `seleccion.test.ts`, `limite.ts`, `motor_requisito.test.ts`, `guardado.ts`, `tick.ts`, `bifurcaciones.test.ts`, `mantener.test.ts`, `App.svelte`, `anillo3.test.ts`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.0426812585499316 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `capa3/fuego.ts` to `sim_capa3.py`, `motorPagina.ts`, `Escarcha.svelte`, `formato`, `estratos.ts`, `tick.ts`, `Escalado e Ignición`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `pantallas/Vacio.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.056329113924050635 - nodes in this community are weakly interconnected._
- **Why does `soft_cristales()` connect `sim_capa3.py` to `capa3/fuego.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._