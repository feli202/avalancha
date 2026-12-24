# Graph Report - Avalancha  (2026-12-24)

## Corpus Check
- 436 files · ~485,150 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .bin 5, (none) 3)

## Summary
- 4640 nodes · 13701 edges · 181 communities (168 shown, 13 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 433 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d3bd3df6`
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
- defectos_cargas.test.ts
- pila.worker.ts
- guardado.ts
- juego.svelte.ts
- formato
- Red.svelte
- Instalar.svelte
- Elementos.svelte
- recompensas.test.ts
- motorPagina.ts
- PilaVisual
- Espacio.svelte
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
- ayudas.svelte.ts
- escarcha_reliquias.test.ts
- Planetas.svelte
- Lienzo
- capa2/defectos.ts
- Pila.svelte
- json
- Capa 2 · Bucle, producción y balance
- State
- tick
- estrella.ts
- grillas.ts
- sim_capa2.py
- fuego.test.ts
- ComoFunciona.svelte
- PaseItch.svelte
- probe.py
- beta.test.ts
- Estratos.svelte
- recompensas.test.ts
- Nebulosa.svelte
- relicario.ts
- balance_capa3.test.ts
- Ayuda.svelte
- cielo.svelte.ts
- capa4.test.ts
- capturas-itch.mjs
- compresion.md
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
- formato.ts
- compilerOptions
- capa4_sim.test.ts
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
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Conexiones.svelte
- medir-capa3.mjs
- motor.test.ts
- Lamina.svelte
- RelicarioResumen.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- optica.md
- Arena
- cursores.mjs
- tope.test.ts
- capturas-visual.mjs
- partida50.mjs
- geometrias_capa4.mjs
- reinicios.ts
- esBeta
- Capa 2 · Relicario de Cristal
- arco
- automat_capas.test.ts
- Cómo quedó el Motor (fase 4, beta)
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
- linea_base.test.ts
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
- core/index.ts
- src/main.ts
- Capa 2 · Estratos
- comprobar.sh
- estadisticasAnonimas.ts
- Colaborar en Avalancha
- guardado.test.ts
- capa3/fuego.ts
- Sí
- cristal.ts
- geoPila
- hitos_autocompradores.md
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- escalado_ignicion.md
- ayuda
- README.md
- Histograma.svelte
- Capa 1 · Interfaz de la Arena
- Temperatura, Motor de Brasas y reparto del calor
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- capturas-nodos.mjs
- bifurcaciones.test.ts
- mantener
- mover1
- constelacion.ts
- velocidadEstrato
- Capa 1 · La pila (física y pila visual)
- Distribución: web, PWA, versión, comunidad
- leerRelicario
- Capa 1 · Interfaz de la Arena
- Supernova, estética y puente a la Capa 5
- App.svelte
- INDICE.md
- pielCielo
- costoMejoraEscarcha

## God Nodes (most connected - your core abstractions)
1. `State` - 132 edges
2. `estadoInicial()` - 121 edges
3. `tick()` - 103 edges
4. `deserializar()` - 94 edges
5. `vitest` - 87 edges
6. `break_infinity.js` - 84 edges
7. `formato()` - 74 edges
8. `jugar2()` - 71 edges
9. `txt` - 66 edges
10. `formatoMult()` - 64 edges

## Surprising Connections (you probably didn't know these)
- `Cómo está hecho (prompt 5, beta)` --references--> `fundir_nucleo()`  [INFERRED]
  docs/capa4/tabla_periodica.md → balance/sim_capa4.py
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts
- `Puñado` --references--> `punado()`  [INFERRED]
  docs/capa1/economia.md → src/core/tick.ts
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts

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

## Communities (181 total, 13 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.05
Nodes (47): addlog(), hm(), ablandar(), acomodar(), bot_vacio(), brasas(), brasas_eco(), buy_casc() (+39 more)

### Community 1 - "pantallas/Vacio.svelte"
Cohesion: 0.06
Nodes (67): altoPanel, altoPi, comprar(), dentro, e10(), efectoAdentro, efectoVacio, gana (+59 more)

### Community 2 - "PopComunidad.svelte"
Cohesion: 0.22
Nodes (15): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+7 more)

### Community 3 - "desglose.ts"
Cohesion: 0.18
Nodes (32): cascadaC(), multAnillos(), multCascada(), multColor(), mutEf(), partesV(), valor(), hitoColor() (+24 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (56): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+48 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (45): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+37 more)

### Community 7 - "defectos_cargas.test.ts"
Cohesion: 0.03
Nodes (67): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, En el juego (fase 8, 2026-11-26, solo en la beta), 2026-11-30, abierto(), baseAnillo(), cargaHecha(), CARGAS (+59 more)

### Community 8 - "pila.worker.ts"
Cohesion: 0.11
Nodes (13): adentro, bin, fotos, granos, pila, radio, TAMANOS, LOTE (+5 more)

### Community 9 - "guardado.ts"
Cohesion: 0.13
Nodes (23): esBifurcacion(), brasasEsquirlaFuego(), limitarTermostato(), tVieja(), campoInvalido(), CODIGO_BETA, dec(), MODELO (+15 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.05
Nodes (48): entrar(), cruzar(), MarcaBeta, instantanea(), Aviso, avisoActivo(), abandonarDefectoYa(), arrancar() (+40 more)

### Community 11 - "formato"
Cohesion: 0.17
Nodes (25): anillos(), densidad(), cuadro(), efectoCompra(), esq(), tipCompra(), tipAporte(), vale() (+17 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (54): ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, arrastro, bifurca, caja, centro (+46 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.07
Nodes (34): PWA (`public/manifest.webmanifest`), enApp(), enIframe, esMovil(), EventoInstalar, instalar, leer(), marcarOfrecida() (+26 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (51): acercar(), anchoTira, arrastrar(), arrastro, dedos, derecho(), e, elegir() (+43 more)

### Community 15 - "recompensas.test.ts"
Cohesion: 0.06
Nodes (29): POR_MEMORIA, topeHoras(), COMPRAS_ESQUIRLAS, MEJORAS_HORNO, requisitoSector(), en, es, MecTxt (+21 more)

### Community 16 - "motorPagina.ts"
Cohesion: 0.11
Nodes (27): En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), costoTexto(), efectoPieza(), estadoPieza(), valorPieza(), calor(), magma(), milesK() (+19 more)

### Community 17 - "PilaVisual"
Cohesion: 0.06
Nodes (3): Respuesta, PilaVisual, celdasLlena()

### Community 18 - "Espacio.svelte"
Cohesion: 0.08
Nodes (48): pulso, MejoraEspacio, avanzarEspacio(), costoEspacio(), hayMejoraEspacio(), mejorarEspacio(), MEJORAS_ESPACIO, puedeEspacio() (+40 more)

### Community 19 - "play"
Cohesion: 0.09
Nodes (12): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+4 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.06
Nodes (43): Cómo quedó en el juego, A, abierta, alto, ANCHO, brillo, colapso(), colapsoDe() (+35 more)

### Community 21 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 22 - "clips.ts"
Cohesion: 0.14
Nodes (21): BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer() (+13 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.09
Nodes (14): Cantidad, activa, CANTIDADES, COLOR, columnas, HITO_DE, orden, pestanas (+6 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.08
Nodes (35): ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar(), circulo() (+27 more)

### Community 25 - "formulas.ts"
Cohesion: 0.13
Nodes (28): Cómo quedó (fase 6, beta), Capa 2 (Fuego, en beta), cascadaEf(), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva() (+20 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.06
Nodes (37): brilloEscarcha(), crecimientoEscarcha(), faltaRuptura(), producto(), alcance, CELDAS, crece(), D (+29 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.18
Nodes (5): Banda, banda(), EstratosLienzo, caja(), HIELO_PIEL()

### Community 30 - "Logros.svelte"
Cohesion: 0.03
Nodes (90): ANILLO3, ESCENAS, paletaBase(), PALETAS, REDES, AVISOS, capasAyuda(), borrarPartida() (+82 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.09
Nodes (27): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+19 more)

### Community 32 - "escalado.test.ts"
Cohesion: 0.09
Nodes (13): Cómo quedó (fase 3, beta), comprarFuego(), puedeComprarFuego(), CompraEsquirla, ajustes, caliente(), conFuego(), i0 (+5 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.07
Nodes (29): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+21 more)

### Community 34 - "capa4_sim.test.ts"
Cohesion: 0.08
Nodes (45): colapsar(), colapsoAutoListo(), compresionNucleo(), masaAlColapsar(), masaColapso(), proximoColapso(), puedeColapsar(), tNucleo() (+37 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.09
Nodes (33): e, ELEMENTOS, foto, fuertes, gris(), grupo(), LLAMA, nh (+25 more)

### Community 37 - "ayudas.svelte.ts"
Cohesion: 0.19
Nodes (19): Las liberaciones (se abren en momentos distintos), ultimaCompresion(), umbralLog10(), caudal(), ayudaAnillos(), ayudaComprimir(), ayudaDensidad(), ayudaItem() (+11 more)

### Community 38 - "escarcha_reliquias.test.ts"
Cohesion: 0.14
Nodes (7): fueraDeLinea(), caliente(), conFuego(), desde(), i0, MARCA, Ref

### Community 39 - "Planetas.svelte"
Cohesion: 0.04
Nodes (73): Planeta, polvo(), alcance, alineacion(), w(), alto, ang, arrastra (+65 more)

### Community 41 - "capa2/defectos.ts"
Cohesion: 0.13
Nodes (26): Implementado (fase 8, 2026-12-01), Estado (2026-12-24), energiaPorGrano(), cascadaX(), cicloCargas(), coloresX(), DEFECTOS_11, densidadFija() (+18 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.05
Nodes (48): bajar(), cajaAlto, cajaAncho, colorLluvia, comp, dedos, dibujarMarco(), distancia() (+40 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 45 - "State"
Cohesion: 0.18
Nodes (7): capicua(), contadoresVacios(), monocromo(), num(), transicion(), Vigia, vigia()

### Community 46 - "tick"
Cohesion: 0.08
Nodes (67): Cómo quedó el Escalado (fase 9, solo en la beta), congelada(), enInfinito(), GRANOS_MAX, INFINITO, infinitoRoto(), produccion(), MAX_COMPRAS (+59 more)

### Community 47 - "estrella.ts"
Cohesion: 0.08
Nodes (29): nube, nucleo, bien, foto, GEOMETRIAS, H, pintar, R (+21 more)

### Community 48 - "grillas.ts"
Cohesion: 0.16
Nodes (18): celdaEn(), celdaRadial(), DIAG, distancia(), donde(), duena(), enAnillo(), GEOMETRIAS (+10 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.08
Nodes (17): Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic(), play_arena() (+9 more)

### Community 50 - "fuego.test.ts"
Cohesion: 0.05
Nodes (16): frenos(), { chico = false }, enf, f, modo(), n2(), puede, s (+8 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.09
Nodes (25): CapaAyuda, conGrav(), ACENTO, actual, avalanchas, caja, capa, capa2() (+17 more)

### Community 52 - "PaseItch.svelte"
Cohesion: 0.09
Nodes (28): Pase de partida (itch.io → GitHub Pages, Safari → app instalada), importar(), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase (+20 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "beta.test.ts"
Cohesion: 0.10
Nodes (29): Puerta de la beta (fase 1B), Almacen, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo(), leerAntesDeBeta() (+21 more)

### Community 55 - "Estratos.svelte"
Cohesion: 0.05
Nodes (38): Cómo quedó la Ignición (fase 10, solo en la beta), abrirEstrato(), abrirLlenos(), costoAbrir(), lleno(), puedeAbrir(), separacion(), abierto (+30 more)

### Community 56 - "recompensas.test.ts"
Cohesion: 0.08
Nodes (46): Automatización (de todo el juego), Panel, Qué se desbloquea, autoDisponible(), umbralDe(), MEJORAS_ESCARCHA, costoAbrirLog10(), costoMejora() (+38 more)

### Community 57 - "Nebulosa.svelte"
Cohesion: 0.11
Nodes (31): CFG4, comprarEstelar(), costoEstelar(), elegirTipo(), estelarProximamente(), hayEstelar(), puedeComprarEstelar(), tieneEstelar() (+23 more)

### Community 58 - "relicario.ts"
Cohesion: 0.05
Nodes (97): Fusión, Inventario, Cómo quedó (fase 7, beta), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), armada, casilleros, celda() (+89 more)

### Community 59 - "balance_capa3.test.ts"
Cohesion: 0.06
Nodes (46): autoActivo(), comprimir(), puedeComprimir(), MUTACIONES, compra(), oferta(), aplicar(), colorDe() (+38 more)

### Community 60 - "Ayuda.svelte"
Cohesion: 0.17
Nodes (17): Guías, a, anillo, caja, cerrar(), clave, rotulo, t (+9 more)

### Community 61 - "cielo.svelte.ts"
Cohesion: 0.13
Nodes (30): gris, aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro() (+22 more)

### Community 62 - "capa4.test.ts"
Cohesion: 0.09
Nodes (12): ignicion(), entrarCapa4(), COPIA_CAPA4, Partida, Historial, Contadores, i0, MARCA (+4 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "compresion.md"
Cohesion: 0.10
Nodes (16): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales (+8 more)

### Community 65 - "banda"
Cohesion: 0.22
Nodes (4): armarMuro(), capacidad(), Embudo, esPoro()

### Community 66 - "lamina/Colapso.svelte"
Cohesion: 0.08
Nodes (27): A, EJ, foto, g(), gana, H, largo(), MARCAS (+19 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "estadoInicial"
Cohesion: 0.06
Nodes (32): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, encenderTodo(), Automat, ceros() (+24 more)

### Community 70 - "pilaVisual.ts"
Cohesion: 0.13
Nodes (20): U_GEO, UBICAR, BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes (+12 more)

### Community 71 - "package.json"
Cohesion: 0.08
Nodes (27): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+19 more)

### Community 72 - "strings/index.ts"
Cohesion: 0.05
Nodes (45): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), svelte, Moneda, Via (+37 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.06
Nodes (24): playwright-core, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], enIgnicion(), fallas, MITAD, REAL (+16 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "formato.ts"
Cohesion: 0.09
Nodes (16): UMBRALES_TEMPLE, hayTermo, prox, s, T, termo, th, BANDA (+8 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals (+8 more)

### Community 78 - "capa4_sim.test.ts"
Cohesion: 0.09
Nodes (12): Canal, CANALES, Config4, Efecto, Empuje, MejoraAdentro, NodoEstelar, TIPOS_ESTRELLA (+4 more)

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
Cohesion: 0.07
Nodes (5): bonos(), Bonos, por(), Player, Fuego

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

### Community 89 - "deserializar"
Cohesion: 0.10
Nodes (20): vitest, logrosConPremio(), contadores(), deserializar(), leerMarca(), mismaForma(), positivo(), serializar() (+12 more)

### Community 90 - "mantener.test.ts"
Cohesion: 0.13
Nodes (16): Cómo se ve, compraGrande(), apretarNodo(), cortar(), down(), move(), otro(), paso() (+8 more)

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
Cohesion: 0.16
Nodes (15): conPiel(), enCielo(), lugarPiel(), chip(), Destino, dice, Enlace, lados (+7 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.11
Nodes (20): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+12 more)

### Community 97 - "motor.test.ts"
Cohesion: 0.12
Nodes (5): caliente(), conFuego(), MARCA, PILA_RED, vuelta()

### Community 98 - "Lamina.svelte"
Cohesion: 0.11
Nodes (11): @fontsource/space-grotesk, CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, alCuerpo() (+3 more)

### Community 99 - "RelicarioResumen.svelte"
Cohesion: 0.12
Nodes (14): grado(), color(), COLORES, filas, grado(), guardadas, inventario, lava (+6 more)

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 101 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "optica.md"
Cohesion: 0.12
Nodes (12): Pulido · Defectos con giro, Pulido · La Óptica (le da salida al Vidrio), Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador, Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden) (+4 more)

### Community 104 - "Arena"
Cohesion: 0.17
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "tope.test.ts"
Cohesion: 0.15
Nodes (10): Cómo quedó (fase 1A, para todos, sin la marca de beta), gastado(), pasoTope(), toparCristales(), COPIA_TOPE, exportar(), copiarPartida(), partidaActual() (+2 more)

### Community 107 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (7): correr(), DIAG, GEO, hex(), radial(), RECTOS, xy()

### Community 110 - "reinicios.ts"
Cohesion: 0.24
Nodes (11): Capa, CAPAS, Clave, NUCLEO, Clave, conservadas(), permanentes(), Prestigio (+3 more)

### Community 111 - "esBeta"
Cohesion: 0.07
Nodes (31): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Los 7 principios, Pulido de la Capa 3 · Principios (+23 more)

### Community 112 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.40
Nodes (5): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "automat_capas.test.ts"
Cohesion: 0.16
Nodes (14): AUTOS_BETA, COMPRAS_AUTO, EN_ORDEN, GrupoAuto, GRUPOS_AUTO, gruposVisibles(), tiene(), ve() (+6 more)

### Community 115 - "Cómo quedó el Motor (fase 4, beta)"
Cohesion: 0.20
Nodes (19): Cómo quedó el Motor (fase 4, beta), abiertos(), desenrollar(), elegirReparto(), etapaMotor(), moverBorde(), partes(), ponerBorde() (+11 more)

### Community 116 - "fotos.ts"
Cohesion: 0.12
Nodes (13): nivelDe(), nuevaPila(), cargar(), libres, pila, abrirFoto(), bajadas, bajarFotos() (+5 more)

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "sonido.ts"
Cohesion: 0.14
Nodes (32): comprar(), tomar(), tomar(), tomar(), abrir(), ACORDES, aplicarVolumen(), arenita() (+24 more)

### Community 120 - "hitos_fundicion.test.ts"
Cohesion: 0.11
Nodes (21): Hecho (2026-11-30, rama `julian/hitos-fundicion`), NIVEL_MAX_RED, arranqueHitos(), Hito, HITOS, HITOS_HECHOS, LISTA_HITOS, proximoHito() (+13 more)

### Community 121 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 122 - "Debug.svelte"
Cohesion: 0.15
Nodes (9): RITMO_MAX, IDS, finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos (+1 more)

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
Cohesion: 0.20
Nodes (8): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Cómo está hecho (prompt 6, beta), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "linea_base.test.ts"
Cohesion: 0.33
Nodes (8): fnv(), huella(), nodo, ordenar(), PARTIDAS, prestigios(), resumen(), sinCapa4()

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 132 - "seleccion.test.ts"
Cohesion: 0.21
Nodes (5): gota(), LUZ_ESTRATO(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 134 - "Geometria"
Cohesion: 0.18
Nodes (6): Geometria, PilaGeo, Toma, Pedido, Foto, PilaViva

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.33
Nodes (5): Dos temperaturas, El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "resumen.ts"
Cohesion: 0.06
Nodes (37): Cómo quedó (fase 3, solo en la beta), La Fundición, puedeFundir(), alCuerpo(), { arena = false }, confirmar(), descargar(), fundir() (+29 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.36
Nodes (4): COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.11
Nodes (13): TIPOS, [dir, dev = 'http://localhost:5173'], srv, TIPOS, cdp(), edge, errores, espera() (+5 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (5): Lo que da el simulador (2026-12-24), Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "core/index.ts"
Cohesion: 0.10
Nodes (48): break_infinity.js, CFG1, Config1, Curva, MutId, precioLog10(), Exp, CFG2 (+40 more)

### Community 143 - "src/main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 144 - "Capa 2 · Estratos"
Cohesion: 0.33
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "estadisticasAnonimas.ts"
Cohesion: 0.18
Nodes (13): finCapa2(), DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, { onclick }, activas() (+5 more)

### Community 148 - "guardado.test.ts"
Cohesion: 0.16
Nodes (9): CLAVE, COPIA_CADA_MS, COPIAS, RESPALDO, VERSION, LIMPIEZAS, Migracion, MIGRACIONES (+1 more)

### Community 149 - "capa3/fuego.ts"
Cohesion: 0.07
Nodes (80): En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), cargasCompletas(), enfriandoEf(), escarchaEterna() (+72 more)

### Community 150 - "Sí"
Cohesion: 0.14
Nodes (14): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`) (+6 more)

### Community 152 - "geoPila"
Cohesion: 0.29
Nodes (7): Cómo se juega, El Vacío y π, En el juego (prompt 8, detrás de la beta), Las geometrías (lineales, cada una mejor que la anterior), Que no se pueda romper (adentro no se reinicia nada), pintar, geoPila()

### Community 153 - "hitos_autocompradores.md"
Cohesion: 0.10
Nodes (14): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo, 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple, Deshielo, nodo de fuego nuevo (+6 more)

### Community 156 - "escalado_ignicion.md"
Cohesion: 0.13
Nodes (13): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3), Escarcha eterna (Frío con fuego), Fase 11 (auditoría), El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero) (+5 more)

### Community 157 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 159 - "Histograma.svelte"
Cohesion: 0.12
Nodes (18): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+10 more)

### Community 160 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.20
Nodes (10): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Logros, Revelado progresivo (`revelado` en config), Tienda (+2 more)

### Community 161 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.20
Nodes (8): Pulido · El Motor: la página de la capa, Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 162 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 163 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.40
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 164 - "capturas-nodos.mjs"
Cohesion: 0.24
Nodes (8): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws

### Community 165 - "bifurcaciones.test.ts"
Cohesion: 0.11
Nodes (27): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Fase 9 (beta), esquirlasPorSegundo(), tipEsquirlas(), lado(), abismoHeladoLog10(), BIFURCACIONES, cambiarLado() (+19 more)

### Community 166 - "mantener"
Cohesion: 0.36
Nodes (5): mantener(), cortar(), down(), move(), paso()

### Community 168 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 169 - "constelacion.ts"
Cohesion: 0.29
Nodes (5): Astro, CLASES, CONSTELACION, ESTRELLA, [RA0, D0]

### Community 170 - "velocidadEstrato"
Cohesion: 0.40
Nodes (6): empuje(), factores(), gamma(), porMinuto(), tipVelocidad(), velocidadEstrato()

### Community 172 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.40
Nodes (4): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual

### Community 173 - "Distribución: web, PWA, versión, comunidad"
Cohesion: 0.40
Nodes (5): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos

### Community 174 - "leerRelicario"
Cohesion: 0.70
Nodes (5): leerRelicario(), ent(), foto(), leer(), vacia()

### Community 175 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.12
Nodes (13): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación, Logros que son progresión (todas las capas), Reglas, Tipos de recompensa (+5 more)

### Community 176 - "Supernova, estética y puente a la Capa 5"
Cohesion: 0.50
Nodes (4): Estética del vacío, La Supernova (fin de la capa), Puente a la Capa 5, Supernova, estética y puente a la Capa 5

### Community 177 - "App.svelte"
Cohesion: 0.05
Nodes (41): abierta(), automatica(), cerrada, claveAuto(), enTienda, filas, items, Modo (+33 more)

### Community 178 - "INDICE.md"
Cohesion: 0.13
Nodes (6): Antes de empezar: migración de partidas, En el juego (prompt 9, detrás de la beta), Espacio-tiempo (mitad de la capa), Cómo está hecho (prompt 7, beta), Planetas (antes, las reliquias), Arquitectura

### Community 180 - "costoMejoraEscarcha"
Cohesion: 0.83
Nodes (4): costoMejoraEscarcha(), mejorarEscarcha(), mejorarEscarchaSola(), puedeMejorarEscarcha()

## Knowledge Gaps
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `deserializar` to `pantallas/Vacio.svelte`, `PopComunidad.svelte`, `desglose.ts`, `defectos_cargas.test.ts`, `pila.worker.ts`, `guardado.ts`, `Elementos.svelte`, `recompensas.test.ts`, `motorPagina.ts`, `Espacio.svelte`, `Automatizacion.svelte`, `Logros.svelte`, `estratosLienzo.ts`, `escalado.test.ts`, `capa4_sim.test.ts`, `escarcha_reliquias.test.ts`, `Planetas.svelte`, `capa2/defectos.ts`, `Pila.svelte`, `tick`, `grillas.ts`, `fuego.test.ts`, `PaseItch.svelte`, `beta.test.ts`, `Estratos.svelte`, `recompensas.test.ts`, `Nebulosa.svelte`, `relicario.ts`, `balance_capa3.test.ts`, `cielo.svelte.ts`, `capa4.test.ts`, `estadoInicial`, `pilaVisual.ts`, `package.json`, `motorFuego.ts`, `formato.ts`, `capa4_sim.test.ts`, `ref_node_child_process`, `mantener.test.ts`, `motor.test.ts`, `tope.test.ts`, `reinicios.ts`, `automat_capas.test.ts`, `fotos.ts`, `rafaga.test.ts`, `hitos_fundicion.test.ts`, `botones_capa.test.ts`, `linea_base.test.ts`, `seleccion.test.ts`, `limite.ts`, `motor_requisito.test.ts`, `core/index.ts`, `guardado.test.ts`, `Histograma.svelte`, `bifurcaciones.test.ts`, `App.svelte`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.047719298245614036 - nodes in this community are weakly interconnected._
- **Why does `formato()` connect `formato` to `pantallas/Vacio.svelte`, `Motor.svelte`, `defectos_cargas.test.ts`, `juego.svelte.ts`, `Red.svelte`, `recompensas.test.ts`, `motorPagina.ts`, `Espacio.svelte`, `Automatizacion.svelte`, `Escarcha.svelte`, `Logros.svelte`, `Estadisticas.svelte`, `ayudas.svelte.ts`, `Pila.svelte`, `tick`, `ComoFunciona.svelte`, `PaseItch.svelte`, `Estratos.svelte`, `recompensas.test.ts`, `Nebulosa.svelte`, `relicario.ts`, `strings/index.ts`, `formato.ts`, `esBeta`, `resumen.ts`, `capa3/fuego.ts`, `Histograma.svelte`, `Capa 1 · Interfaz de la Arena`, `bifurcaciones.test.ts`, `App.svelte`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `pantallas/Vacio.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.061458718992965566 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `tick` to `sim_capa3.py`, `formato`, `Estratos.svelte`, `core/index.ts`, `capa3/fuego.ts`, `escalado_ignicion.md`, `bifurcaciones.test.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._