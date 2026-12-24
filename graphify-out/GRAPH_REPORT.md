# Graph Report - Avalancha  (2026-12-24)

## Corpus Check
- 431 files · ~474,771 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .bin 5, (none) 3)

## Summary
- 4402 nodes · 12866 edges · 177 communities (159 shown, 18 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 423 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4059721a`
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
- Defectos.svelte
- pila.worker.ts
- guardado.ts
- juego.svelte.ts
- ayudas.svelte.ts
- Red.svelte
- Instalar.svelte
- Elementos.svelte
- recompensas.test.ts
- motorPagina.ts
- PilaVisual
- Escalado e Ignición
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
- escalado.test.ts
- Estadisticas.svelte
- capa4_sim.test.ts
- Fuego
- Tabla.svelte
- Tienda.svelte
- escarcha_reliquias.test.ts
- Planetas.svelte
- Lienzo
- capa2/defectos.ts
- Pila.svelte
- json
- Capa 2 · Bucle, producción y balance
- State
- core/index.ts
- estrella.ts
- grillas.ts
- sim_capa2.py
- elegir
- ComoFunciona.svelte
- Relicario.svelte
- probe.py
- pase.test.ts
- Estratos.svelte
- bot.ts
- Nebulosa.svelte
- relicario.ts
- balance_capa3.test.ts
- Ayuda.svelte
- cielo.svelte.ts
- infinito.ts
- capturas-itch.mjs
- compresion.md
- banda
- lamina/Colapso.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- autoDisponible
- pilaVisual.ts
- package.json
- strings/index.ts
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- Entrada.svelte
- compilerOptions
- state.ts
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
- serializar
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Capas.svelte
- medir-capa3.mjs
- red.ts
- Vacio.svelte
- RelicarioResumen.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- Ritmo, balance e implementación
- Arena
- cursores.mjs
- tope.ts
- ref_node_child_process
- partida50.mjs
- geometrias_capa4.mjs
- estadoInicial
- Progreso
- equiparMejores
- arco
- Pulido · Ritmo nuevo (10–12 h activas)
- capa3/fuego.ts
- fotos.ts
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- ayudaCapas.ts
- capturas-ios-app.mjs
- apretarNodo
- fraccionAngulo
- textos-2.0.py
- medir-estratos.mjs
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- hitos_fundicion.test.ts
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
- estratos.ts
- src/main.ts
- Capa 2 · Estratos
- comprobar.sh
- estadisticasAnonimas.ts
- Colaborar en Avalancha
- Avalancha — instrucciones para Claude Code
- conexiones.ts
- Sí
- cristal.ts
- geoPila
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- INDICE.md
- crearFuegoGL
- README.md
- Histograma.svelte
- Pulido · Bifurcaciones fuego o hielo
- Pulido · El mapa: cómo se entrelaza todo
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- Pulido de la Capa 3 · Principios
- bifurcaciones.test.ts
- planetas.md
- punto
- rgbT
- tocarBrasa
- Capa 1 · Interfaz de la Arena
- App.svelte
- arquitectura.md
- .vestir
- nombrePiel

## God Nodes (most connected - your core abstractions)
1. `State` - 127 edges
2. `estadoInicial()` - 120 edges
3. `tick()` - 101 edges
4. `deserializar()` - 92 edges
5. `vitest` - 86 edges
6. `break_infinity.js` - 83 edges
7. `formato()` - 73 edges
8. `jugar2()` - 71 edges
9. `txt` - 65 edges
10. `formatoMult()` - 62 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Cómo está hecho (prompt 5, beta)` --references--> `fundir_nucleo()`  [INFERRED]
  docs/capa4/tabla_periodica.md → balance/sim_capa4.py
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Qué es` --references--> `finCapa2()`  [INFERRED]
  docs/capa2/bucle_y_balance.md → src/capas/capa2/infinito.ts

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

## Communities (177 total, 18 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.05
Nodes (46): addlog(), ablandar(), acomodar(), bot_vacio(), brasas(), brasas_eco(), buy_casc(), buy_mut() (+38 more)

### Community 1 - "pantallas/Vacio.svelte"
Cohesion: 0.06
Nodes (64): altoPanel, altoPi, comprar(), cruzar(), dentro, e10(), efectoAdentro, efectoVacio (+56 more)

### Community 2 - "PopComunidad.svelte"
Cohesion: 0.24
Nodes (14): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+6 more)

### Community 3 - "desglose.ts"
Cohesion: 0.18
Nodes (32): cascadaC(), multAnillos(), multCascada(), multColor(), mutEf(), partesV(), valor(), aporteEscarcha() (+24 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.04
Nodes (47): a, ab, ABRE, APERTURA, arrastrando, avisos, brasasOrbita, caja (+39 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (46): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+38 more)

### Community 7 - "Defectos.svelte"
Cohesion: 0.10
Nodes (33): volverCon(), cfgRq(), COLOR, conCargas, conGrupo2, entrar(), foco, nf (+25 more)

### Community 8 - "pila.worker.ts"
Cohesion: 0.11
Nodes (14): adentro, bin, fotos, granos, pila, radio, TAMANOS, LADO (+6 more)

### Community 9 - "guardado.ts"
Cohesion: 0.07
Nodes (43): brasasEsquirlaFuego(), tVieja(), TIPOS_ESTRELLA, ELEMENTOS, logrosConPremio(), contadores(), COPIA_CADA_MS, COPIA_CAPA4 (+35 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.05
Nodes (55): Cómo quedó la Ignición (fase 10, solo en la beta), Reglas vigentes, Medidas, MarcaBeta, historialVacio(), log10E(), registrar(), Aviso (+47 more)

### Community 11 - "ayudas.svelte.ts"
Cohesion: 0.14
Nodes (35): umbralLog10(), anillos(), caudal(), densidad(), cuadro(), efectoCompra(), tipAporte(), tipCompra() (+27 more)

### Community 12 - "Red.svelte"
Cohesion: 0.03
Nodes (67): aDibujo(), ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca (+59 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.05
Nodes (55): PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), paseDeHash(), urlConPase(), enApp(), enIframe (+47 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (52): acercar(), anchoTira, arrastrar(), arrastro, comprar(), dedos, derecho(), e (+44 more)

### Community 15 - "recompensas.test.ts"
Cohesion: 0.06
Nodes (25): POR_MEMORIA, MEJORAS_HORNO, NODOS_FUEGO, RECOMPENSAS, AUTOS_BETA, en, es, MecTxt (+17 more)

### Community 16 - "motorPagina.ts"
Cohesion: 0.11
Nodes (29): En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), opticaCargas(), Config3, ecoTempleX(), flujo(), Freno, frenos(), ReglaFreno (+21 more)

### Community 18 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 19 - "play"
Cohesion: 0.08
Nodes (13): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+5 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.06
Nodes (41): CANALES, A, abierta, alto, ANCHO, brillo, colapsoDe(), da() (+33 more)

### Community 21 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 22 - "clips.ts"
Cohesion: 0.14
Nodes (20): BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer() (+12 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (31): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), MODOS, Hito, Automat, Cantidad, COMPRAS_AUTO (+23 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.07
Nodes (38): pilaPara(), abrirFoto(), ALTO, ANCHO, anillos(), azar(), cache, caraReliquia() (+30 more)

### Community 25 - "formulas.ts"
Cohesion: 0.13
Nodes (28): Cómo quedó (fase 6, beta), Capa 2 (Fuego, en beta), cascadaEf(), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva() (+20 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.07
Nodes (53): costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), escarchaEterna(), esquirlasPorSegundo(), factoresCrecimiento(), factoresRuptura() (+45 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.18
Nodes (3): Banda, EstratosLienzo, rgb()

### Community 30 - "Logros.svelte"
Cohesion: 0.03
Nodes (90): CARGAS, ANILLO3, ESCENAS, paletaBase(), COLORES_DALTONISMO, EFECTOS, FONDOS, MARCOS (+82 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (26): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+18 more)

### Community 32 - "escalado.test.ts"
Cohesion: 0.09
Nodes (29): En el código (fase 5, solo en la beta), Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), Fase 9 (beta), La Red de fuego, calorProduccionLog10(), comprarEsquirla() (+21 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.05
Nodes (37): ayuda(), down(), focus(), leave(), mostrar(), ocultar(), FUENTES_V, abiertos (+29 more)

### Community 34 - "capa4_sim.test.ts"
Cohesion: 0.08
Nodes (46): RITMO_MAX, ignicion(), colapsar(), colapsoAutoListo(), compresionNucleo(), entrarCapa4(), masaAlColapsar(), masaColapso() (+38 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.10
Nodes (23): e, ELEMENTOS, foto, fuertes, grupo(), LLAMA, nh, NOMBRES (+15 more)

### Community 37 - "Tienda.svelte"
Cohesion: 0.10
Nodes (40): abierta(), automatica(), cerrada, claveAuto(), compra(), enTienda, filas, items (+32 more)

### Community 38 - "escarcha_reliquias.test.ts"
Cohesion: 0.09
Nodes (21): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Cuándo y cómo, Guardado, Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), Antes del 2026-11-30, migrarRelicario(), redConFuego() (+13 more)

### Community 39 - "Planetas.svelte"
Cohesion: 0.04
Nodes (73): polvo(), alcance, alineacion(), w(), alto, ang, arrastra, arrastrar() (+65 more)

### Community 41 - "capa2/defectos.ts"
Cohesion: 0.10
Nodes (49): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargaHecha(), cargasAbiertas() (+41 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.05
Nodes (45): bajar(), cajaAlto, cajaAncho, colorLluvia, comp, dedos, dibujarMarco(), distancia() (+37 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 45 - "State"
Cohesion: 0.11
Nodes (16): MutId, State, capicua(), contadoresVacios(), monocromo(), num(), transicion(), Vigia (+8 more)

### Community 46 - "core/index.ts"
Cohesion: 0.08
Nodes (50): Progreso fuera de línea (las dos capas), break_infinity.js, vitest, comprimir(), puedeComprimir(), CFG1, Config1, Curva (+42 more)

### Community 47 - "estrella.ts"
Cohesion: 0.11
Nodes (31): nucleo, pintar, nucleo, pintar, RGB, BRILLO, CALOR, crearEstrella() (+23 more)

### Community 48 - "grillas.ts"
Cohesion: 0.15
Nodes (20): celdaEn(), celdaRadial(), DIAG, distancia(), donde(), duena(), enAnillo(), GEOMETRIAS (+12 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.08
Nodes (17): Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic(), play_arena() (+9 more)

### Community 50 - "elegir"
Cohesion: 0.29
Nodes (12): tomar(), tomar(), elegir(), elegirSola(), reliquiasDelInfinito(), reliquiasPorInfinito(), tiposReliquia(), unaDeCada() (+4 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.08
Nodes (24): CapaAyuda, Entrada, entrada(), ACENTO, actual, avalanchas, caja, capa (+16 more)

### Community 52 - "Relicario.svelte"
Cohesion: 0.08
Nodes (28): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+20 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "pase.test.ts"
Cohesion: 0.07
Nodes (46): Infinito, Puerta de la beta (fase 1B), Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Receta: agregar una capa (Capa N), ritmoAuto(), campoInvalido(), Almacen, codigoValido() (+38 more)

### Community 55 - "Estratos.svelte"
Cohesion: 0.07
Nodes (35): abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel(), conPieza() (+27 more)

### Community 56 - "bot.ts"
Cohesion: 0.19
Nodes (23): abrirEstrato(), costoAbrir(), costoAbrirLog10(), costoMejora(), costoMejoraLog10(), mejorarEstrato(), mejorarEstratosSolo(), puedeAbrir() (+15 more)

### Community 57 - "Nebulosa.svelte"
Cohesion: 0.19
Nodes (18): CompraNebulosa, comprarNebulosa(), costoNebulosaLog10(), crecerNebulosa(), esPieza(), hayNebulosa(), hayTelescopio(), MEJORAS_NEBULOSA (+10 more)

### Community 58 - "relicario.ts"
Cohesion: 0.14
Nodes (31): Cómo quedó (fase 7, beta), disolverSel(), engarzarSel(), acomodar(), ambar(), casilleros(), conFoto(), conRel() (+23 more)

### Community 59 - "balance_capa3.test.ts"
Cohesion: 0.08
Nodes (42): Cómo quedó (fase 3, solo en la beta), Pulido · Las Brasas, de nuevo, Cómo quedó (fase 3, beta), precioLog10(), MEJORAS_ESCARCHA, tipRefrigerante(), Bifurcacion, brasasAlFundir() (+34 more)

### Community 60 - "Ayuda.svelte"
Cohesion: 0.16
Nodes (18): Guías, a, anillo, caja, cerrar(), clave, rotulo, t (+10 more)

### Community 61 - "cielo.svelte.ts"
Cohesion: 0.13
Nodes (32): gris(), gris, aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css() (+24 more)

### Community 62 - "infinito.ts"
Cohesion: 0.20
Nodes (23): Cómo quedó el Escalado (fase 9, solo en la beta), infinitoRoto(), conReintento(), abandonarDefecto(), blando(), cerrarInfinito(), cristalesAlInfinito(), cristalesPorSegundo() (+15 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "compresion.md"
Cohesion: 0.10
Nodes (15): Capa 1 · Compresión e Infinito, Compresión, Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales, Balance (2026-11-25) (+7 more)

### Community 65 - "banda"
Cohesion: 0.21
Nodes (6): armarMuro(), banda(), capacidad(), Embudo, esPoro(), caja()

### Community 66 - "lamina/Colapso.svelte"
Cohesion: 0.09
Nodes (23): A, EJ, foto, g(), gana, H, largo(), MARCAS (+15 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "autoDisponible"
Cohesion: 0.12
Nodes (18): Automatización (de todo el juego), Panel, Qué se desbloquea, autoActivo(), autoDisponible(), encenderTodo(), Regla, autocomprar() (+10 more)

### Community 70 - "pilaVisual.ts"
Cohesion: 0.15
Nodes (12): U_GEO, UBICAR, BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes (+4 more)

### Community 71 - "package.json"
Cohesion: 0.08
Nodes (28): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+20 more)

### Community 72 - "strings/index.ts"
Cohesion: 0.05
Nodes (51): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), svelte, Moneda, Via, MARCAS, max, s, teq (+43 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.29
Nodes (9): ABRE, AMIN, CERRADA, ciclo(), CIERRA, Cuadro, periodo(), vibracion() (+1 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.05
Nodes (30): playwright-core, abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS, errores, tomas (+22 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "Entrada.svelte"
Cohesion: 0.14
Nodes (7): noSeEscribio, preguntar, tabla, alCuerpo(), { T, titulo, tabla, si, no, aceptar, cerrar, error = '' }, SHADERS_ESTRELLA, SHADERS_POZO

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals (+8 more)

### Community 78 - "state.ts"
Cohesion: 0.09
Nodes (33): Canal, CFG4, Config4, Efecto, Empuje, MejoraAdentro, MejoraNebulosa, MejoraVacio (+25 more)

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

### Community 89 - "serializar"
Cohesion: 0.05
Nodes (24): NODOS, AUTOS, BETA_ABIERTA, Partida, serializar(), Historial, Contadores, CAPAS (+16 more)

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

### Community 95 - "Capas.svelte"
Cohesion: 0.06
Nodes (34): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+26 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "red.ts"
Cohesion: 0.18
Nodes (15): Config2, Defecto, bajoHielo(), oculto(), vistas, abierto(), ABRE_RED, CENTRO (+7 more)

### Community 98 - "Vacio.svelte"
Cohesion: 0.09
Nodes (18): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, bien, foto (+10 more)

### Community 99 - "RelicarioResumen.svelte"
Cohesion: 0.10
Nodes (18): grado(), color(), COLORES, filas, grado(), guardadas, huecos, inventario (+10 more)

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

### Community 104 - "Arena"
Cohesion: 0.17
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "tope.ts"
Cohesion: 0.20
Nodes (13): Antes de empezar: migración de partidas, Cómo quedó (fase 1A, para todos, sin la marca de beta), ESTRATOS, MejoraEstrato, costoRed(), cristalesDe(), conEst(), Est (+5 more)

### Community 107 - "ref_node_child_process"
Cohesion: 0.07
Nodes (27): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+19 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (7): correr(), DIAG, GEO, hex(), radial(), RECTOS, xy()

### Community 110 - "estadoInicial"
Cohesion: 0.07
Nodes (36): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, DEFECTOS, TIPOS, Capa (+28 more)

### Community 111 - "Progreso"
Cohesion: 0.14
Nodes (12): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos (+4 more)

### Community 112 - "equiparMejores"
Cohesion: 0.13
Nodes (27): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Inventario, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), Relicario de fuego (Engarces con fuego) (+19 more)

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 115 - "capa3/fuego.ts"
Cohesion: 0.11
Nodes (40): Cómo quedó el Motor (fase 4, beta), abiertos(), ABRE, avanzarVuelta(), calor(), desenrollar(), elegirReparto(), etapaMotor() (+32 more)

### Community 116 - "fotos.ts"
Cohesion: 0.11
Nodes (13): nuevaPila(), cargar(), libres, Pedido, pila, bajadas, bajarFotos(), FotoPila (+5 more)

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "sonido.ts"
Cohesion: 0.17
Nodes (27): abrir(), ACORDES, aplicarVolumen(), arenita(), avalancha(), azar(), campana(), Capa (+19 more)

### Community 120 - "ayudaCapas.ts"
Cohesion: 0.10
Nodes (28): Hecho (2026-11-30, rama `julian/hitos-fundicion`), umbralDe(), DEFECTOS_11, metaLog10(), arranqueHitos(), cristalesHito(), HITOS, HITOS_HECHOS (+20 more)

### Community 121 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 122 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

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
Cohesion: 0.20
Nodes (8): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Cómo está hecho (prompt 6, beta), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "hitos_fundicion.test.ts"
Cohesion: 0.09
Nodes (22): cargas1(), entrarDefecto(), fundir(), importar(), avanzada(), conFuego(), D14, D58 (+14 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 132 - "seleccion.test.ts"
Cohesion: 0.25
Nodes (5): gota(), LUZ_ESTRATO(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "limite.ts"
Cohesion: 0.70
Nodes (3): crearAtenuador(), crearLimite(), crearRefresco()

### Community 134 - "Geometria"
Cohesion: 0.23
Nodes (4): Geometria, PilaGeo, Foto, PilaViva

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
Cohesion: 0.09
Nodes (28): sacarFoto(), alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera (+20 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.31
Nodes (6): Sector, fichaSector(), COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, espera(), ev(), medir(), [modo, origen, archivo, out = '.', ahorro = 'normal'], pend (+1 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.29
Nodes (5): Lo que da el simulador (2026-12-24), Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "estratos.ts"
Cohesion: 0.19
Nodes (21): energiaPorGrano(), deshielo(), esquirlasAlRomper(), abrirLlenos(), crecerEstratos(), CURVA, empuje(), escaladoPermeabilidad() (+13 more)

### Community 143 - "src/main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 144 - "Capa 2 · Estratos"
Cohesion: 0.29
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "estadisticasAnonimas.ts"
Cohesion: 0.11
Nodes (19): finCapa2(), DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, abierta, alCuerpo() (+11 more)

### Community 148 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 149 - "conexiones.ts"
Cohesion: 0.09
Nodes (45): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Pulido · Calor de la pila, dos temperaturas y Temple, Implementado (fase 8, 2026-12-01), En el juego (2026-12-01) (+37 more)

### Community 150 - "Sí"
Cohesion: 0.10
Nodes (18): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`) (+10 more)

### Community 152 - "geoPila"
Cohesion: 0.29
Nodes (7): Cómo se juega, El Vacío y π, En el juego (prompt 8, detrás de la beta), Las geometrías (lineales, cada una mejor que la anterior), Que no se pueda romper (adentro no se reinicia nada), pintar, geoPila()

### Community 153 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 156 - "INDICE.md"
Cohesion: 0.11
Nodes (13): Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Las liberaciones (se abren en momentos distintos), Pulido · Defectos con giro, Pulido · Limpieza (+5 more)

### Community 159 - "Histograma.svelte"
Cohesion: 0.13
Nodes (14): contarAvalancha(), Corrida, limpiarHistorial(), MAX_CORRIDAS, muestraAvalancha(), num(), nums(), POR_DECADA (+6 more)

### Community 160 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 161 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 162 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 163 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.40
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 164 - "Pulido de la Capa 3 · Principios"
Cohesion: 0.67
Nodes (3): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar

### Community 165 - "bifurcaciones.test.ts"
Cohesion: 0.11
Nodes (29): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor (+21 more)

### Community 168 - "punto"
Cohesion: 0.67
Nodes (3): agarrarLupa(), moverLupa(), punto()

### Community 169 - "rgbT"
Cohesion: 0.67
Nodes (3): colorT(), PALETA, rgbT()

### Community 175 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.09
Nodes (20): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Revelado progresivo (`revelado` en config), Tienda, Capa 2 · Interfaz de Cristalización (+12 more)

### Community 177 - "App.svelte"
Cohesion: 0.08
Nodes (20): PX_MAX, accion(), alInf, alta, arrastre, comp, conFundir, def (+12 more)

### Community 178 - "arquitectura.md"
Cohesion: 0.12
Nodes (10): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual, Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad (+2 more)

## Knowledge Gaps
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `pantallas/Vacio.svelte`, `PopComunidad.svelte`, `desglose.ts`, `pila.worker.ts`, `guardado.ts`, `Elementos.svelte`, `recompensas.test.ts`, `motorPagina.ts`, `Automatizacion.svelte`, `Logros.svelte`, `estratosLienzo.ts`, `escalado.test.ts`, `capa4_sim.test.ts`, `escarcha_reliquias.test.ts`, `Planetas.svelte`, `capa2/defectos.ts`, `State`, `grillas.ts`, `pase.test.ts`, `balance_capa3.test.ts`, `cielo.svelte.ts`, `autoDisponible`, `pilaVisual.ts`, `package.json`, `motorFuego.ts`, `serializar`, `mantener.test.ts`, `ref_node_child_process`, `estadoInicial`, `capa3/fuego.ts`, `fotos.ts`, `rafaga.test.ts`, `ayudaCapas.ts`, `botones_capa.test.ts`, `hitos_fundicion.test.ts`, `seleccion.test.ts`, `limite.ts`, `motor_requisito.test.ts`, `conexiones.ts`, `bifurcaciones.test.ts`, `App.svelte`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.04792792792792793 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `infinito.ts` to `sim_capa3.py`, `ayudas.svelte.ts`, `Escalado e Ignición`, `Escarcha.svelte`, `escalado.test.ts`, `balance_capa3.test.ts`, `estratos.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `pantallas/Vacio.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.05995975855130785 - nodes in this community are weakly interconnected._
- **Why does `soft_cristales()` connect `sim_capa3.py` to `infinito.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._