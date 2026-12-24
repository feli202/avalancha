# Graph Report - Avalancha  (2026-12-24)

## Corpus Check
- 446 files · ~499,346 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .bin 5, (none) 3)

## Summary
- 4744 nodes · 14082 edges · 182 communities (167 shown, 15 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 452 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `35f6d934`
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
- conexiones.ts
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
- tope.ts
- Estadisticas.svelte
- capa4_sim.test.ts
- Fuego
- Tabla.svelte
- formato
- core/index.ts
- Planetas.svelte
- Lienzo
- capa2/defectos.ts
- Pila.svelte
- json
- Capa 2 · Bucle, producción y balance
- State
- estrella.ts
- lamina/Vacio.svelte
- grillas.ts
- sim_capa2.py
- temple.test.ts
- ComoFunciona.svelte
- pase.test.ts
- probe.py
- beta.test.ts
- Estratos.svelte
- escalado.test.ts
- Opciones.svelte
- Relicario.svelte
- balance_capa3.test.ts
- nivelRed
- cielo.svelte.ts
- Arena
- capturas-itch.mjs
- compresion.md
- banda
- lamina/Colapso.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- capa4_sim.test.ts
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
- resumen.ts
- apretarNodo
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Conexiones.svelte
- medir-capa3.mjs
- compra
- historial.ts
- RelicarioResumen.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- Ritmo, balance e implementación
- color.ts
- cursores.mjs
- escarcha_reliquias.test.ts
- capturas-visual.mjs
- redConFuego
- geometrias_capa4.mjs
- estadoInicial
- Progreso
- limpieza.test.ts
- arco
- recompensas.test.ts
- motor.test.ts
- fotos.ts
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- State
- capturas-ios-app.mjs
- automatizacion.test.ts
- fraccionAngulo
- textos-2.0.py
- medir-estratos.mjs
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- tick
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
- Capa 1 · Interfaz de la Arena
- capa3/fuego.ts
- Capa 2 · Relicario de Cristal
- comprobar.sh
- estadisticasAnonimas.ts
- Colaborar en Avalancha
- guardado.ts
- capa2/config.ts
- Sí
- cristal.ts
- Capa 2 · Estratos
- hitos_autocompradores.md
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Escalado e Ignición
- conRel
- README.md
- formatoMult
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- Temperatura, Motor de Brasas y reparto del calor
- Pulido · Ritmo nuevo (10–12 h activas)
- Nucleosíntesis: la tabla periódica
- capturas-capa2.mjs
- bifurcaciones.test.ts
- mantener.test.ts
- .vestir
- Estilo: visual, sonido, accesibilidad y textos
- bucle_y_balance.md
- arquitectura.md
- Pulido · El mapa: cómo se entrelaza todo
- leerRelicario
- Ayuda.svelte
- espacio_tiempo.md
- App.svelte
- Avalancha — Capa 4: Vacío (diseño)
- planetas.md
- anillo3.test.ts
- Pulido de la Capa 3 · Principios

## God Nodes (most connected - your core abstractions)
1. `State` - 137 edges
2. `estadoInicial()` - 123 edges
3. `tick()` - 106 edges
4. `deserializar()` - 96 edges
5. `vitest` - 88 edges
6. `break_infinity.js` - 85 edges
7. `formato()` - 78 edges
8. `jugar2()` - 71 edges
9. `txt` - 69 edges
10. `formatoMult()` - 67 edges

## Surprising Connections (you probably didn't know these)
- `Fase 11 (auditoría)` --references--> `densidadFuego()`  [INFERRED]
  docs/capa3/temperatura_motor.md → src/capas/capa3/fuego.ts
- `Reglas al implementar` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/principios.md → src/capas/capa3/fuego.ts
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts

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

## Communities (182 total, 15 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.04
Nodes (51): ablandar(), acomodar(), avanzar_gigantes(), bot_anti(), bot_vacio(), brasas(), brasas_eco(), buy_casc() (+43 more)

### Community 1 - "pantallas/Vacio.svelte"
Cohesion: 0.05
Nodes (72): altoPanel, altoPi, comprar(), dentro, efectoAdentro, efectoVacio, gana, geo (+64 more)

### Community 2 - "PopComunidad.svelte"
Cohesion: 0.22
Nodes (15): Partida, Historial, AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado() (+7 more)

### Community 3 - "desglose.ts"
Cohesion: 0.16
Nodes (39): cascadaC(), cascadaEf(), Exp, GRANOS_MAX, multAnillos(), multCascada(), multColor(), mutEf() (+31 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (54): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+46 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (44): ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar(), comprar_esquirlas() (+36 more)

### Community 7 - "Defectos.svelte"
Cohesion: 0.06
Nodes (37): CFG2, CARGAS, DefectoId, DEFECTOS, volverCon(), entrarDefecto(), cfgRq(), COLOR (+29 more)

### Community 8 - "pila.worker.ts"
Cohesion: 0.13
Nodes (10): adentro, bin, fotos, granos, pila, radio, TAMANOS, Pila (+2 more)

### Community 9 - "conexiones.ts"
Cohesion: 0.15
Nodes (26): En el código (fase 5, solo en la beta), En el juego (fase 5, 2026-12-01), tipRefrigerante(), fundirVidrio(), hornoEncendido(), lechoInfinito(), puedeComprarFuego(), refrigeranteX() (+18 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.04
Nodes (73): mantener(), tecla(), todo(), mutacionesDisponibles(), conFoto(), ignicion(), entrarCapa4(), cruzar() (+65 more)

### Community 11 - "relicario.ts"
Cohesion: 0.18
Nodes (24): Cómo quedó (fase 7, beta), ambar(), casilleros(), elegirSola(), encenderFuego(), fusionAutomatica(), inventarioLleno(), lava() (+16 more)

### Community 12 - "Red.svelte"
Cohesion: 0.03
Nodes (62): aDibujo(), ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca (+54 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.05
Nodes (45): PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), enApp(), enIframe, esMovil(), EventoInstalar, instalar, leer() (+37 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (54): proximamente(), acercar(), anchoTira, arrastrar(), arrastro, da, dedos, derecho() (+46 more)

### Community 15 - "en.ts"
Cohesion: 0.10
Nodes (14): en, es, MecTxt, N, NodoTxt, Entrada, MECANICAS, DEL_JUEGO (+6 more)

### Community 16 - "motorPagina.ts"
Cohesion: 0.14
Nodes (20): Implementado (fase 8, 2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), opticaCargas(), SECTORES, algunaPieza(), apuntarEspejo(), costoOptica(), ESPEJABLES (+12 more)

### Community 17 - "PilaVisual"
Cohesion: 0.06
Nodes (4): Dibujo, Respuesta, PilaVisual, celdasLlena()

### Community 18 - "State"
Cohesion: 0.04
Nodes (58): pulso, avanzarEspacio(), costoEspacio(), hayMejoraEspacio(), mejorarEspacio(), MEJORAS_ESPACIO, puedeEspacio(), topeEspacio() (+50 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (13): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+5 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.06
Nodes (39): A, abierta, alto, ANCHO, brillo, da(), exponente(), ficha (+31 more)

### Community 21 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 22 - "clips.ts"
Cohesion: 0.13
Nodes (22): BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer() (+14 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.09
Nodes (14): Cantidad, activa, CANTIDADES, COLOR, columnas, HITO_DE, orden, pestanas (+6 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.07
Nodes (38): ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar(), circulo() (+30 more)

### Community 25 - "Tienda.svelte"
Cohesion: 0.06
Nodes (55): Cómo quedó (fase 6, beta), MUTACIONES, MutId, costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva() (+47 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (48): costoMejoraEscarcha(), crecimientoEscarcha(), escarchaEterna(), esquirlasPorSegundo(), factoresCrecimiento(), faltaRuptura(), mejorarEscarcha(), mejorarEscarchaSola() (+40 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.18
Nodes (3): Banda, EstratosLienzo, rgb()

### Community 30 - "Logros.svelte"
Cohesion: 0.05
Nodes (49): ANILLO3, ESCENAS, capasAyuda(), GRANOS, { id }, activa, avisar, CAPAS (+41 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (26): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+18 more)

### Community 32 - "tope.ts"
Cohesion: 0.29
Nodes (9): Cómo quedó (fase 1A, para todos, sin la marca de beta), ESTRATOS, conEst(), Est, gastado(), Linea, lineas(), pasoTope() (+1 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.05
Nodes (37): ayuda(), down(), focus(), leave(), mostrar(), ocultar(), FUENTES_V, abiertos (+29 more)

### Community 34 - "capa4_sim.test.ts"
Cohesion: 0.08
Nodes (36): colapsar(), colapsoAutoListo(), compresionNucleo(), masaAlColapsar(), masaColapso(), proximoColapso(), puedeColapsar(), tNucleo() (+28 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.11
Nodes (19): e, ELEMENTOS, foto, fuertes, gris(), grupo(), LLAMA, nh (+11 more)

### Community 37 - "formato"
Cohesion: 0.06
Nodes (44): esq(), abrePieza(), costoTexto(), cuesta(), vale(), requisitoSector(), Moneda, Via (+36 more)

### Community 38 - "core/index.ts"
Cohesion: 0.10
Nodes (31): comprarEstelar(), costoEstelar(), elegirTipo(), estelarProximamente(), hayEstelar(), puedeComprarEstelar(), tieneEstelar(), CompraNebulosa (+23 more)

### Community 39 - "Planetas.svelte"
Cohesion: 0.04
Nodes (73): polvo(), alcance, alineacion(), w(), alto, ang, arrastra, arrastrar() (+65 more)

### Community 41 - "capa2/defectos.ts"
Cohesion: 0.07
Nodes (53): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargaHecha(), cargas1() (+45 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.06
Nodes (39): bajar(), cajaAlto, cajaAncho, colorLluvia, comp, cuadro(), dedos, dibujarMarco() (+31 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 45 - "State"
Cohesion: 0.18
Nodes (10): capicua(), Contadores, contadoresVacios(), monocromo(), num(), transicion(), Vigia, volviste() (+2 more)

### Community 46 - "estrella.ts"
Cohesion: 0.08
Nodes (41): nube, pintar, nucleo, noSeEscribio, preguntar, tabla, pintar, RGB (+33 more)

### Community 47 - "lamina/Vacio.svelte"
Cohesion: 0.07
Nodes (19): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, bien, foto (+11 more)

### Community 48 - "grillas.ts"
Cohesion: 0.15
Nodes (20): celdaEn(), celdaRadial(), DIAG, distancia(), donde(), duena(), enAnillo(), GEOMETRIAS (+12 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (21): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), l10(), _load() (+13 more)

### Community 50 - "temple.test.ts"
Cohesion: 0.10
Nodes (19): cambiarModo(), comprarRefrigerante(), costoRefrigerante(), limitarTermostato(), proximoUmbralTemple(), puedeComprarRefrigerante(), puedeEnfriar(), { chico = false } (+11 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.05
Nodes (52): energiaPorGrano(), defectosCompletos(), enVidrio(), brilloEscarcha(), deshielo(), esquirlasAlRomper(), crecerEstratos(), empuje() (+44 more)

### Community 52 - "pase.test.ts"
Cohesion: 0.16
Nodes (17): aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv(), LARGO_MAX_URL (+9 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "beta.test.ts"
Cohesion: 0.07
Nodes (34): Infinito, Puerta de la beta (fase 1B), campoInvalido(), Almacen, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, entrarBeta() (+26 more)

### Community 55 - "Estratos.svelte"
Cohesion: 0.07
Nodes (37): lleno(), abierto, AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel(), conPieza() (+29 more)

### Community 56 - "escalado.test.ts"
Cohesion: 0.07
Nodes (51): Cómo quedó el Escalado (fase 9, solo en la beta), Cómo quedó (fase 3, solo en la beta), Pulido · Las Brasas, de nuevo, cargasCompletas(), blando(), cerrarInfinito(), cristalesAlInfinito(), cristalesPorSegundo() (+43 more)

### Community 57 - "Opciones.svelte"
Cohesion: 0.05
Nodes (40): importar(), COLORES_DALTONISMO, EFECTOS, FONDOS, PALETAS, REDES, AVISOS, capaDe() (+32 more)

### Community 58 - "Relicario.svelte"
Cohesion: 0.08
Nodes (29): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+21 more)

### Community 59 - "balance_capa3.test.ts"
Cohesion: 0.10
Nodes (30): Cómo quedó (fase 3, beta), puedeRomperEscarcha(), romperEscarcha(), memoria(), comprarFuego(), costoRefrigeranteLog10(), precioFuego(), comprarPieza() (+22 more)

### Community 60 - "nivelRed"
Cohesion: 0.17
Nodes (23): Automatización (de todo el juego), Panel, Qué se desbloquea, 2026-11-30, bajoHielo(), comprar(), oculto(), vistas (+15 more)

### Community 61 - "cielo.svelte.ts"
Cohesion: 0.12
Nodes (28): sector(), instrumento(), cuadro(), dibujar(), paso(), css(), cuerpoNegro(), aClaridad() (+20 more)

### Community 62 - "Arena"
Cohesion: 0.19
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "compresion.md"
Cohesion: 0.11
Nodes (13): Capa 1 · Compresión e Infinito, Compresión, Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve (+5 more)

### Community 65 - "banda"
Cohesion: 0.21
Nodes (6): armarMuro(), banda(), capacidad(), Embudo, esPoro(), caja()

### Community 66 - "lamina/Colapso.svelte"
Cohesion: 0.10
Nodes (19): A, EJ, foto, g(), gana, H, largo(), MARCAS (+11 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "capa4_sim.test.ts"
Cohesion: 0.10
Nodes (6): CANALES, TIPOS_ESTRELLA, ELEMENTOS, base, Caso, i0

### Community 70 - "pilaVisual.ts"
Cohesion: 0.12
Nodes (18): U_GEO, UBICAR, BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes (+10 more)

### Community 71 - "package.json"
Cohesion: 0.08
Nodes (28): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+20 more)

### Community 72 - "strings/index.ts"
Cohesion: 0.05
Nodes (52): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), svelte, UMBRALES_TEMPLE, MARCAS, max, s, teq, lista (+44 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.05
Nodes (28): playwright-core, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], enIgnicion(), fallas, MITAD, REAL (+20 more)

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
Cohesion: 0.05
Nodes (49): hayAntiarena(), implosionar(), puedeImplosionar(), puedeRebobinar(), avanzarGigantes(), cambiarPapel(), hayCriticalidad(), MEJORAS_CRITICALIDAD (+41 more)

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

### Community 89 - "resumen.ts"
Cohesion: 0.13
Nodes (18): circulo(), Ctx, marco(), sacarFoto(), desdeFoto(), conMarco(), MARCOS, foto (+10 more)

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
Cohesion: 0.17
Nodes (14): enCielo(), lugarPiel(), chip(), Destino, dice, Enlace, lados, lugar() (+6 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "compra"
Cohesion: 0.16
Nodes (21): encender(), encenderEstelar(), pulso(), tomar(), tomar(), hacer(), cambiar(), comprar() (+13 more)

### Community 98 - "historial.ts"
Cohesion: 0.29
Nodes (11): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+3 more)

### Community 99 - "RelicarioResumen.svelte"
Cohesion: 0.10
Nodes (22): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+14 more)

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

### Community 104 - "color.ts"
Cohesion: 0.21
Nodes (13): aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), DRAPER, xyzCuerpoNegro(), crear() (+5 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "escarcha_reliquias.test.ts"
Cohesion: 0.11
Nodes (16): MEJORAS_ESCARCHA, huecos, equipadas(), MODOS, TIPOS, Pieza, caliente(), conFuego() (+8 more)

### Community 107 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 108 - "redConFuego"
Cohesion: 0.22
Nodes (9): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo, Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego, redConFuego() (+1 more)

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (7): correr(), DIAG, GEO, hex(), radial(), RECTOS, xy()

### Community 110 - "estadoInicial"
Cohesion: 0.07
Nodes (33): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Capa, CAPAS, Clave (+25 more)

### Community 111 - "Progreso"
Cohesion: 0.09
Nodes (20): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Antes, Capa 2 (Fuego, en beta) (+12 more)

### Community 112 - "limpieza.test.ts"
Cohesion: 0.17
Nodes (16): Fusión, Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), devolverPulido(), elegir(), equiparMejores(), fusionables(), fusionarSolas() (+8 more)

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "recompensas.test.ts"
Cohesion: 0.13
Nodes (29): Cómo quedó la Ignición (fase 10, solo en la beta), precioLog10(), costoMejoraEscarchaLog10(), abrirEstrato(), abrirLlenos(), costoAbrir(), costoAbrirLog10(), costoMejora() (+21 more)

### Community 115 - "motor.test.ts"
Cohesion: 0.14
Nodes (29): Cómo quedó el Motor (fase 4, beta), Antes del 2026-11-30, abiertos(), desenrollar(), elegirReparto(), etapaMotor(), fraccionAngulo(), moverBorde() (+21 more)

### Community 116 - "fotos.ts"
Cohesion: 0.11
Nodes (14): nivelDe(), nuevaPila(), cargar(), libres, pila, pilaPara(), abrirFoto(), bajadas (+6 more)

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "sonido.ts"
Cohesion: 0.20
Nodes (16): abrir(), ACORDES, aplicarVolumen(), arenita(), azar(), Capa, CAPAS, componer() (+8 more)

### Community 120 - "State"
Cohesion: 0.05
Nodes (67): autoActivo(), autoDisponible(), encenderTodo(), POR_MEMORIA, Config1, Curva, NODOS, Hito (+59 more)

### Community 121 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 122 - "automatizacion.test.ts"
Cohesion: 0.29
Nodes (6): Automat, conAuto(), conRed(), disparo(), rico, soloMemoria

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

### Community 128 - "tick"
Cohesion: 0.06
Nodes (60): Progreso fuera de línea (las dos capas), break_infinity.js, vitest, comprimir(), puedeComprimir(), CFG1, congelada(), enInfinito() (+52 more)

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
Cohesion: 0.16
Nodes (7): Geometria, PilaGeo, Pedido, pintar, Foto, PilaViva, Sismo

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
Nodes (27): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+19 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.53
Nodes (4): COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.12
Nodes (12): [dir, dev = 'http://localhost:5173'], srv, TIPOS, cdp(), edge, errores, espera(), ev() (+4 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.17
Nodes (10): Lo que da el simulador (2026-12-24), Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas), Cómo se juega, El Vacío y π, En el juego (prompt 8, detrás de la beta) (+2 more)

### Community 142 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.29
Nodes (7): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Revelado progresivo (`revelado` en config), Tienda

### Community 143 - "capa3/fuego.ts"
Cohesion: 0.09
Nodes (45): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), Pulido · Calor de la pila, dos temperaturas y Temple, En el juego (2026-12-01), Fase 9 (beta), Estado (2026-12-24) (+37 more)

### Community 144 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.29
Nodes (7): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Inventario, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), esquirlasDisolver()

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "estadisticasAnonimas.ts"
Cohesion: 0.18
Nodes (13): finCapa2(), DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, { onclick }, activas() (+5 more)

### Community 148 - "guardado.ts"
Cohesion: 0.06
Nodes (48): esBifurcacion(), brasasEsquirlaFuego(), tVieja(), logrosConPremio(), contadores(), COPIA_CAPA4, dec(), deserializar() (+40 more)

### Community 149 - "capa2/config.ts"
Cohesion: 0.50
Nodes (3): Config2, Defecto, Nodo

### Community 150 - "Sí"
Cohesion: 0.10
Nodes (18): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`) (+10 more)

### Community 152 - "Capa 2 · Estratos"
Cohesion: 0.29
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 153 - "hitos_autocompradores.md"
Cohesion: 0.13
Nodes (11): Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Antes de empezar: migración de partidas, Pulido · Defectos con giro, Pulido · Limpieza (+3 more)

### Community 156 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 157 - "conRel"
Cohesion: 0.43
Nodes (7): disolverSel(), acomodar(), conRel(), disolver(), fusionar(), nuevoId(), pieza()

### Community 159 - "formatoMult"
Cohesion: 0.13
Nodes (35): Las liberaciones (se abren en momentos distintos), Cómo quedó la Temperatura (fase 3, beta), ultimaCompresion(), umbralDe(), umbralLog10(), anillos(), caudal(), densidad() (+27 more)

### Community 160 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.40
Nodes (5): Deshielo, nodo de fuego nuevo, Dónde se ven, Hecho (2026-11-30, rama `julian/hitos-fundicion`), La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 161 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.33
Nodes (6): El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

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
Nodes (21): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada() (+13 more)

### Community 166 - "mantener.test.ts"
Cohesion: 0.18
Nodes (11): DOBLE_MS, espera(), mantener(), cortar(), down(), move(), paso(), PASO_MIN_MS (+3 more)

### Community 169 - "Estilo: visual, sonido, accesibilidad y textos"
Cohesion: 0.40
Nodes (5): Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 170 - "bucle_y_balance.md"
Cohesion: 0.18
Nodes (8): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales, Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

### Community 172 - "arquitectura.md"
Cohesion: 0.11
Nodes (13): Capa 1 · La pila (física y pila visual), Física real que sostiene la economía, Pila visual, Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está (+5 more)

### Community 173 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 174 - "leerRelicario"
Cohesion: 0.21
Nodes (12): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), migrarRelicario(), completar(), leerRelicario() (+4 more)

### Community 175 - "Ayuda.svelte"
Cohesion: 0.13
Nodes (19): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Guías, Momentos, Navegación, a, anillo (+11 more)

### Community 177 - "App.svelte"
Cohesion: 0.07
Nodes (27): escucharInstalacion(), alInf, alta, arrastre, comp, conCapas, conFundir, def (+19 more)

### Community 178 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 180 - "anillo3.test.ts"
Cohesion: 0.42
Nodes (7): pulirSel(), costoPulido(), costoPulidoLog10(), puedePulir(), pulir(), A3, esquirlas()

### Community 181 - "Pulido de la Capa 3 · Principios"
Cohesion: 0.67
Nodes (3): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar

## Knowledge Gaps
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `tick` to `pantallas/Vacio.svelte`, `PopComunidad.svelte`, `desglose.ts`, `Defectos.svelte`, `juego.svelte.ts`, `Elementos.svelte`, `en.ts`, `motorPagina.ts`, `State`, `Automatizacion.svelte`, `Tienda.svelte`, `Logros.svelte`, `estratosLienzo.ts`, `capa4_sim.test.ts`, `formato`, `core/index.ts`, `Planetas.svelte`, `capa2/defectos.ts`, `State`, `grillas.ts`, `temple.test.ts`, `pase.test.ts`, `beta.test.ts`, `escalado.test.ts`, `balance_capa3.test.ts`, `capa4_sim.test.ts`, `pilaVisual.ts`, `package.json`, `motorFuego.ts`, `capa4_criticalidad.test.ts`, `ref_node_child_process`, `resumen.ts`, `historial.ts`, `color.ts`, `escarcha_reliquias.test.ts`, `estadoInicial`, `limpieza.test.ts`, `recompensas.test.ts`, `motor.test.ts`, `fotos.ts`, `rafaga.test.ts`, `State`, `automatizacion.test.ts`, `botones_capa.test.ts`, `seleccion.test.ts`, `limite.ts`, `motor_requisito.test.ts`, `capa3/fuego.ts`, `guardado.ts`, `bifurcaciones.test.ts`, `mantener.test.ts`, `anillo3.test.ts`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.043784895680282106 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `escalado.test.ts` to `sim_capa3.py`, `Escarcha.svelte`, `formato`, `ComoFunciona.svelte`, `recompensas.test.ts`, `Escalado e Ignición`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `pantallas/Vacio.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.04893882646691636 - nodes in this community are weakly interconnected._
- **Why does `soft_cristales()` connect `sim_capa3.py` to `escalado.test.ts`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._