# Graph Report - Avalancha  (2026-12-24)

## Corpus Check
- 454 files · ~512,041 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .bin 5, (none) 3)

## Summary
- 4886 nodes · 14550 edges · 183 communities (168 shown, 15 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 471 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8747a1c3`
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
- ayudaCapas.ts
- Expansion.svelte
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
- Tienda.svelte
- Estadisticas.svelte
- capa4_sim.test.ts
- Fuego
- Tabla.svelte
- formato.ts
- capa4_sistemas.test.ts
- Planetas.svelte
- Lienzo
- defectos_cargas.test.ts
- Pila.svelte
- json
- Capa 2 · Bucle, producción y balance
- State
- estrella.ts
- ref:stylesheet:src/ui/hielo.css
- grillas.ts
- sim_capa2.py
- capa4/planetas.ts
- ComoFunciona.svelte
- pase.test.ts
- probe.py
- beta.test.ts
- Estratos.svelte
- ui/defectos.ts
- Opciones.svelte
- Relicario.svelte
- balance_capa3.test.ts
- nivelRed
- cielo.svelte.ts
- Arena
- capturas-itch.mjs
- INDICE.md
- banda
- lamina/Colapso.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- lectores/fuego.ts
- pilaVisual.ts
- package.json
- ajustes.svelte.ts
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
- motor.test.ts
- apretarNodo
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Temple.svelte
- medir-capa3.mjs
- Antiarena.svelte
- historial.ts
- RelicarioResumen.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- completo
- nebulosa.ts
- cursores.mjs
- capa4.test.ts
- capturas-visual.mjs
- redConFuego
- geometrias_capa4.mjs
- estadoInicial
- Progreso
- relicario.test.ts
- arco
- recompensas.test.ts
- motor.test.ts
- fotos.ts
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- hitos_fundicion.test.ts
- capturas-ios-app.mjs
- limpieza.test.ts
- fraccionAngulo
- textos-2.0.py
- medir-estratos.mjs
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- core/index.ts
- core/planetas.ts
- Jugador
- Jugador
- seleccion.test.ts
- Debug.svelte
- Geometria
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- resumen.ts
- motor_requisito.test.ts
- medir-rendimiento.mjs
- Ritmo, balance e implementación
- fallas_carga1.test.ts
- capa3/fuego.ts
- Capa 2 · Relicario de Cristal
- comprobar.sh
- ayuda
- Colaborar en Avalancha
- guardado.ts
- src/main.ts
- Sí
- cristal.ts
- Capa 2 · Estratos
- escalado_ignicion.md
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- capa4_planetas.test.ts
- linea_base.test.ts
- README.md
- formato
- leerLog10
- hitos_autocompradores.md
- Capa 2 · Red
- Nucleosíntesis: la tabla periódica
- capturas-capa2.mjs
- Capa 2 · Escarcha
- mantener.test.ts
- .vestir
- Estilo: visual, sonido, accesibilidad y textos
- Capa 2 · Defectos
- Capa 1 · La pila (física y pila visual)
- Logros que son progresión (todas las capas)
- leerRelicario
- Capa 2 · Interfaz de Cristalización
- espacio_tiempo.md
- App.svelte
- Avalancha — Capa 4: Vacío (diseño)
- Reglas vigentes
- nombrePiel
- IconoTipo.svelte

## God Nodes (most connected - your core abstractions)
1. `State` - 140 edges
2. `estadoInicial()` - 124 edges
3. `tick()` - 109 edges
4. `deserializar()` - 97 edges
5. `vitest` - 90 edges
6. `break_infinity.js` - 86 edges
7. `formato()` - 78 edges
8. `jugar2()` - 71 edges
9. `txt` - 71 edges
10. `formatoMult()` - 69 edges

## Surprising Connections (you probably didn't know these)
- `Cómo está hecho (prompt 5, beta)` --references--> `fundir_nucleo()`  [INFERRED]
  docs/capa4/tabla_periodica.md → balance/sim_capa4.py
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts
- `Puñado` --references--> `punado()`  [INFERRED]
  docs/capa1/economia.md → src/core/tick.ts
- `En el juego (prompt 8, detrás de la beta)` --references--> `geoPila()`  [INFERRED]
  docs/capa4/vacio_pi.md → src/ui/juego.svelte.ts
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py

## Import Cycles
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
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

## Communities (183 total, 15 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.04
Nodes (55): ablandar(), acierto(), acomodar(), avanzar_gigantes(), avanzar_oscura(), bot_anti(), bot_vacio(), brasas() (+47 more)

### Community 1 - "pantallas/Vacio.svelte"
Cohesion: 0.06
Nodes (74): altoPanel, altoPi, comprar(), cruzar(), dentro, e10(), efectoAdentro, efectoVacio (+66 more)

### Community 2 - "PopComunidad.svelte"
Cohesion: 0.24
Nodes (14): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+6 more)

### Community 3 - "desglose.ts"
Cohesion: 0.16
Nodes (37): cascadaC(), caudal(), multAnillos(), multCascada(), multColor(), mutEf(), partesV(), valor() (+29 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (54): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+46 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (46): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+38 more)

### Community 7 - "Defectos.svelte"
Cohesion: 0.08
Nodes (32): DefectoId, DEFECTOS, enDefecto(), falta(), metaLog10(), puedeEntrar(), volverCon(), abandonarDefecto() (+24 more)

### Community 8 - "pila.worker.ts"
Cohesion: 0.13
Nodes (10): adentro, bin, fotos, granos, pila, radio, TAMANOS, Pila (+2 more)

### Community 9 - "conexiones.ts"
Cohesion: 0.08
Nodes (32): En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, Fase 9 (beta), tipRefrigerante(), brasasAlFundir(), costoHorno(), fundirVidrio(), hornoEncendido() (+24 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.04
Nodes (64): Guías, Medidas, historialVacio(), avisoActivo(), uiMs(), a, anillo, caja (+56 more)

### Community 11 - "relicario.ts"
Cohesion: 0.10
Nodes (36): Inventario, Cómo quedó (fase 7, beta), Cómo quedó (fase 3, beta), Etapas 3 y 4 (fase 7, beta), cerrarInfinito(), costoPulidoLog10(), efectoTipo(), encenderFuego() (+28 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (60): aDibujo(), ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca (+52 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.06
Nodes (45): exportar(), enApp(), enIframe, EventoInstalar, instalar, leer(), marcarOfrecida(), pedirInstalacion() (+37 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (49): acercar(), anchoTira, arrastrar(), arrastro, dedos, derecho(), e, elegir() (+41 more)

### Community 15 - "ayudaCapas.ts"
Cohesion: 0.08
Nodes (24): Iconos y paneles, POR_MEMORIA, COMPRAS_ESQUIRLAS, MEJORAS_HORNO, NODOS_FUEGO, masaGigantes(), CapaAyuda, d() (+16 more)

### Community 16 - "Expansion.svelte"
Cohesion: 0.05
Nodes (61): apuntar(), avanzarOscura(), conOscura(), mediciones(), MEJORAS_EXPANSION, MEJORAS_OSCURA, velocidadKepler(), velocidadReal() (+53 more)

### Community 17 - "PilaVisual"
Cohesion: 0.06
Nodes (5): Dibujo, radioTope(), Respuesta, PilaVisual, celdasLlena()

### Community 18 - "State"
Cohesion: 0.06
Nodes (52): pulso, MejoraEspacio, avanzarEspacio(), costoEspacio(), hayMejoraEspacio(), mejorarEspacio(), MEJORAS_ESPACIO, puedeEspacio() (+44 more)

### Community 19 - "play"
Cohesion: 0.07
Nodes (19): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+11 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.05
Nodes (47): A, abierta, alto, ANCHO, brillo, da(), exponente(), ficha (+39 more)

### Community 21 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 22 - "clips.ts"
Cohesion: 0.13
Nodes (23): BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer() (+15 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.07
Nodes (27): tiposReliquia(), AUTOS_BETA, Cantidad, COMPRAS_AUTO, EN_ORDEN, GrupoAuto, GRUPOS_AUTO, gruposVisibles() (+19 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.07
Nodes (37): ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar(), circulo() (+29 more)

### Community 25 - "Tienda.svelte"
Cohesion: 0.07
Nodes (60): Cómo quedó (fase 6, beta), Capa 2 (Fuego, en beta), Config1, Curva, MUTACIONES, cascadaEf(), costoCascada(), costoCaudal() (+52 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.04
Nodes (55): Cómo quedó el Escalado (fase 9, solo en la beta), brilloEscarcha(), costoMejoraEscarcha(), crecimientoEscarcha(), factoresRuptura(), faltaRuptura(), mejorarEscarcha(), mejorarEscarchaSola() (+47 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.18
Nodes (3): Banda, EstratosLienzo, rgb()

### Community 29 - "Estrella"
Cohesion: 0.07
Nodes (5): estrella(), espacio_nuevo(), estira(), Estrella, materia()

### Community 30 - "Logros.svelte"
Cohesion: 0.04
Nodes (61): ANILLO3, brillo, { lista, ver }, en, es, MecTxt, N, NodoTxt (+53 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (26): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+18 more)

### Community 32 - "Tienda.svelte"
Cohesion: 0.10
Nodes (26): abierta(), automatica(), cerrada, claveAuto(), enTienda, filas, items, Modo (+18 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.07
Nodes (29): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+21 more)

### Community 34 - "capa4_sim.test.ts"
Cohesion: 0.11
Nodes (29): compresionNucleo(), tNucleo(), avanzarNucleo(), comprarElemento(), costoElemento(), elementoListo(), faltaFusion(), fusionando() (+21 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.09
Nodes (25): e, ELEMENTOS, foto, fuertes, grupo(), LLAMA, nh, NOMBRES (+17 more)

### Community 37 - "formato.ts"
Cohesion: 0.04
Nodes (40): UMBRALES_TEMPLE, HITOS_HECHOS, Moneda, Via, desde, f, ganados, lista (+32 more)

### Community 38 - "capa4_sistemas.test.ts"
Cohesion: 0.12
Nodes (19): comprarEstelar(), costoEstelar(), elegirTipo(), estelarProximamente(), hayEstelar(), puedeComprarEstelar(), tieneEstelar(), MEJORAS_NEBULOSA (+11 more)

### Community 39 - "Planetas.svelte"
Cohesion: 0.05
Nodes (36): alcance, alto, ang, arrastra, arrastrar(), bajar(), cambia, cerca (+28 more)

### Community 41 - "defectos_cargas.test.ts"
Cohesion: 0.08
Nodes (21): coloresX(), colorSinEfecto(), densidadFija(), densidadX(), fatigaLog10(), n(), pareja(), presionX() (+13 more)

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
Cohesion: 0.18
Nodes (6): capicua(), monocromo(), num(), transicion(), Vigia, volviste()

### Community 46 - "estrella.ts"
Cohesion: 0.07
Nodes (37): nube, bien, foto, GEOMETRIAS, H, pintar, R, { T, salir } (+29 more)

### Community 47 - "ref:stylesheet:src/ui/hielo.css"
Cohesion: 0.15
Nodes (8): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, @fontsource/lekton, @fontsource/space-grotesk, alCuerpo(), { T, titulo, tabla, si, no, aceptar, cerrar, error = '' }

### Community 48 - "grillas.ts"
Cohesion: 0.11
Nodes (25): celdaEn(), celdaRadial(), DIAG, distancia(), donde(), duena(), enAnillo(), GEOMETRIAS (+17 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (19): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic() (+11 more)

### Community 50 - "capa4/planetas.ts"
Cohesion: 0.18
Nodes (22): polvo(), alineacion(), w(), clave(), mover(), razon(), acomodarOrbitas(), anotarReliquias() (+14 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.09
Nodes (21): ACENTO, actual, avalanchas, caja, capa, costoAnillo(), capaElegida, capas (+13 more)

### Community 52 - "pase.test.ts"
Cohesion: 0.14
Nodes (20): Pase de partida (itch.io → GitHub Pages, Safari → app instalada), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv() (+12 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "beta.test.ts"
Cohesion: 0.08
Nodes (30): Puerta de la beta (fase 1B), Almacen, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo(), leerAntesDeBeta() (+22 more)

### Community 55 - "Estratos.svelte"
Cohesion: 0.07
Nodes (34): lleno(), presionEstrato(), abierto, AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel() (+26 more)

### Community 56 - "ui/defectos.ts"
Cohesion: 0.16
Nodes (14): CARGAS, cfgRq(), textoFalta(), base(), Cambio, grupo(), minuscula(), nombre() (+6 more)

### Community 57 - "Opciones.svelte"
Cohesion: 0.05
Nodes (44): DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, COLORES_DALTONISMO, EFECTOS, FONDOS (+36 more)

### Community 58 - "Relicario.svelte"
Cohesion: 0.07
Nodes (30): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+22 more)

### Community 59 - "balance_capa3.test.ts"
Cohesion: 0.07
Nodes (55): autoActivo(), comprimir(), puedeComprimir(), congelada(), enInfinito(), infinitoRoto(), ItemId, metaAlcanzada() (+47 more)

### Community 60 - "nivelRed"
Cohesion: 0.43
Nodes (8): bajoHielo(), oculto(), vistas, abierto(), c(), escarchaAbierta(), nivelRed(), requisitoRed()

### Community 61 - "cielo.svelte.ts"
Cohesion: 0.10
Nodes (35): pintar, CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, gris() (+27 more)

### Community 62 - "Arena"
Cohesion: 0.17
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "INDICE.md"
Cohesion: 0.15
Nodes (5): Antes de empezar: migración de partidas, Cómo está hecho (prompt 7, beta), Planetas (antes, las reliquias), Arquitectura, Receta: agregar una capa (Capa N)

### Community 65 - "banda"
Cohesion: 0.21
Nodes (6): armarMuro(), banda(), capacidad(), Embudo, esPoro(), caja()

### Community 66 - "lamina/Colapso.svelte"
Cohesion: 0.08
Nodes (25): A, EJ, foto, g(), gana, H, largo(), MARCAS (+17 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "lectores/fuego.ts"
Cohesion: 0.20
Nodes (14): esBifurcacion(), brasasEsquirlaFuego(), limitarTermostato(), tVieja(), Plano, deDec(), ent(), pos() (+6 more)

### Community 70 - "pilaVisual.ts"
Cohesion: 0.12
Nodes (19): U_GEO, UBICAR, Geometria, BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO (+11 more)

### Community 71 - "package.json"
Cohesion: 0.10
Nodes (22): devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1, typescript@^7.0.2, vite@^8.3.8, vitest@^5.1.0, name (+14 more)

### Community 72 - "ajustes.svelte.ts"
Cohesion: 0.05
Nodes (40): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`) (+32 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.05
Nodes (30): playwright-core, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], enIgnicion(), fallas, MITAD, REAL (+22 more)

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
Nodes (45): Canal, CANALES, CFG4, Config4, Efecto, Empuje, MejoraAdentro, NodoEstelar (+37 more)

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

### Community 89 - "motor.test.ts"
Cohesion: 0.12
Nodes (5): caliente(), conFuego(), MARCA, PILA_RED, vuelta()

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

### Community 95 - "Temple.svelte"
Cohesion: 0.07
Nodes (23): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+15 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "Antiarena.svelte"
Cohesion: 0.07
Nodes (39): antiarenaSola(), brasasRebobinar(), hayAntiarena(), implosionar(), MEJORAS_ANTIARENA, puedeImplosionar(), puedeRebobinar(), rebobinar() (+31 more)

### Community 98 - "historial.ts"
Cohesion: 0.11
Nodes (17): contarAvalancha(), Corrida, Historial, limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+9 more)

### Community 99 - "RelicarioResumen.svelte"
Cohesion: 0.10
Nodes (17): grado(), color(), COLORES, filas, grado(), guardadas, huecos, inventario (+9 more)

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 101 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "completo"
Cohesion: 0.18
Nodes (18): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, En el juego (fase 8, 2026-11-26, solo en la beta), baseAnillo(), cargaActual(), cargaHecha(), cargasAbiertas(), cascadaCExtra() (+10 more)

### Community 104 - "nebulosa.ts"
Cohesion: 0.26
Nodes (14): CompraNebulosa, comprarNebulosa(), costoNebulosaLog10(), crecerNebulosa(), esPieza(), hayNebulosa(), hayTelescopio(), nebulosaProximamente() (+6 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "capa4.test.ts"
Cohesion: 0.12
Nodes (20): ignicion(), colapsar(), colapsoAutoListo(), entrarCapa4(), masaAlColapsar(), masaColapso(), proximoColapso(), puedeColapsar() (+12 more)

### Community 107 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 108 - "redConFuego"
Cohesion: 0.09
Nodes (20): Cómo se abren, Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2, Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar (+12 more)

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (7): correr(), DIAG, GEO, hex(), radial(), RECTOS, xy()

### Community 110 - "estadoInicial"
Cohesion: 0.07
Nodes (35): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Capa, CAPAS, Clave (+27 more)

### Community 111 - "Progreso"
Cohesion: 0.07
Nodes (27): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Capa 1 · Arena, Capa 2 · Cristalización (+19 more)

### Community 112 - "relicario.test.ts"
Cohesion: 0.11
Nodes (36): Fusión, Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), Pulido · Limpieza, engarzarSel(), pulirSel(), acomodar(), ambar() (+28 more)

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "recompensas.test.ts"
Cohesion: 0.06
Nodes (85): Cómo quedó la Ignición (fase 10, solo en la beta), Cómo quedó (fase 1A, para todos, sin la marca de beta), umbralDe(), precioLog10(), energiaPorGrano(), mantener(), Config2, Defecto (+77 more)

### Community 115 - "motor.test.ts"
Cohesion: 0.18
Nodes (22): Cómo quedó el Motor (fase 4, beta), Antes del 2026-11-30, abiertos(), desenrollar(), elegirReparto(), etapaMotor(), fraccionAngulo(), moverBorde() (+14 more)

### Community 116 - "fotos.ts"
Cohesion: 0.11
Nodes (14): cargar(), entra(), crecer(), libres, pila, pilaPara(), abrirFoto(), bajadas (+6 more)

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "sonido.ts"
Cohesion: 0.13
Nodes (34): comprar(), encenderEstelar(), pulso(), crearAtenuador(), crearLimite(), crearRefresco(), comprar(), abrir() (+26 more)

### Community 120 - "hitos_fundicion.test.ts"
Cohesion: 0.11
Nodes (22): Automatización (de todo el juego), Panel, Qué se desbloquea, Hecho (2026-11-30, rama `julian/hitos-fundicion`), autoDisponible(), NIVEL_MAX_RED, fundir(), arranqueHitos() (+14 more)

### Community 121 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 122 - "limpieza.test.ts"
Cohesion: 0.12
Nodes (10): Capa 1 · Compresión e Infinito, Compresión, Infinito, campoInvalido(), hoy(), i0, MARCA, NUEVO (+2 more)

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

### Community 128 - "core/index.ts"
Cohesion: 0.05
Nodes (50): Progreso fuera de línea (las dos capas), break_infinity.js, vitest, encenderTodo(), CFG1, MutId, INFINITO, produccion() (+42 more)

### Community 129 - "core/planetas.ts"
Cohesion: 0.19
Nodes (14): Planeta, tam(), canalPlanetas(), cometaCerca(), ConEstrella, ELEMENTO_PLANETA, faltaCometa(), hayCometa() (+6 more)

### Community 132 - "seleccion.test.ts"
Cohesion: 0.25
Nodes (5): gota(), LUZ_ESTRATO(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "Debug.svelte"
Cohesion: 0.16
Nodes (7): finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos, saltar()

### Community 134 - "Geometria"
Cohesion: 0.13
Nodes (12): nuevaPila(), PilaGeo, vacia(), pintar, llena(), pintar, pintar, Foto (+4 more)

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
Nodes (41): Cómo quedó (fase 3, solo en la beta), La Fundición, puedeFundir(), alCuerpo(), { arena = false }, confirmar(), descargar(), fundir() (+33 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.21
Nodes (7): requisitoSector(), fichaSector(), COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector(), vuelta()

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.08
Nodes (16): TIPOS, [dir, dev = 'http://localhost:5173'], srv, TIPOS, cdp(), edge, errores, espera() (+8 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.17
Nodes (10): Lo que da el simulador (2026-12-24), Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas), Cómo se juega, El Vacío y π, En el juego (prompt 8, detrás de la beta) (+2 more)

### Community 142 - "fallas_carga1.test.ts"
Cohesion: 0.15
Nodes (5): abierto(), cargas1(), D14, D58, i0

### Community 143 - "capa3/fuego.ts"
Cohesion: 0.04
Nodes (107): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Implementado (fase 8, 2026-12-01), En el juego (2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), Estado (2026-12-24), cargasCompletas() (+99 more)

### Community 144 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.40
Nodes (5): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 148 - "guardado.ts"
Cohesion: 0.08
Nodes (29): logrosConPremio(), CODIGO_BETA, contadores(), COPIA_CADA_MS, COPIAS, dec(), deserializar(), leerMarca() (+21 more)

### Community 149 - "src/main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 150 - "Sí"
Cohesion: 0.10
Nodes (18): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`) (+10 more)

### Community 152 - "Capa 2 · Estratos"
Cohesion: 0.29
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 153 - "escalado_ignicion.md"
Cohesion: 0.09
Nodes (17): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3), Escarcha eterna (Frío con fuego), Fase 11 (auditoría), El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero) (+9 more)

### Community 156 - "capa4_planetas.test.ts"
Cohesion: 0.20
Nodes (4): PLANETAS, guardar(), i0, piezas

### Community 157 - "linea_base.test.ts"
Cohesion: 0.33
Nodes (8): fnv(), huella(), nodo, ordenar(), PARTIDAS, prestigios(), resumen(), sinCapa4()

### Community 159 - "formato"
Cohesion: 0.10
Nodes (40): Las liberaciones (se abren en momentos distintos), ultimaCompresion(), umbralLog10(), anillos(), densidad(), cuadro(), efectoCompra(), tipCompra() (+32 more)

### Community 160 - "leerLog10"
Cohesion: 0.40
Nodes (4): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), leerLog10()

### Community 161 - "hitos_autocompradores.md"
Cohesion: 0.12
Nodes (13): Pulido · Defectos con giro, Pulido · El Motor: la página de la capa, Pulido · La Óptica (le da salida al Vidrio), Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador, Cómo quedó la Temperatura (fase 3, beta) (+5 more)

### Community 162 - "Capa 2 · Red"
Cohesion: 0.40
Nodes (5): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

### Community 163 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.40
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 164 - "capturas-capa2.mjs"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 165 - "Capa 2 · Escarcha"
Cohesion: 0.67
Nodes (3): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

### Community 166 - "mantener.test.ts"
Cohesion: 0.15
Nodes (14): 2026-11-30, compraGrande(), DOBLE_MS, espera(), mantener(), cortar(), down(), move() (+6 more)

### Community 169 - "Estilo: visual, sonido, accesibilidad y textos"
Cohesion: 0.40
Nodes (5): Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 170 - "Capa 2 · Defectos"
Cohesion: 0.40
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 172 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.67
Nodes (3): Capa 1 · La pila (física y pila visual), Física real que sostiene la economía, Pila visual

### Community 173 - "Logros que son progresión (todas las capas)"
Cohesion: 0.67
Nodes (3): Logros que son progresión (todas las capas), Reglas, Tipos de recompensa

### Community 174 - "leerRelicario"
Cohesion: 0.23
Nodes (11): Cuándo y cómo, Guardado, Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), migrarRelicario(), completar(), leerRelicario(), ent() (+3 more)

### Community 175 - "Capa 2 · Interfaz de Cristalización"
Cohesion: 0.40
Nodes (5): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación

### Community 177 - "App.svelte"
Cohesion: 0.08
Nodes (21): PX_MAX, accion(), alInf, alta, arrastre, comp, conCapas, conFundir (+13 more)

### Community 178 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 179 - "Reglas vigentes"
Cohesion: 0.67
Nodes (3): Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes)

### Community 180 - "nombrePiel"
Cohesion: 0.67
Nodes (3): sector(), conPiel(), nombrePiel()

## Knowledge Gaps
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `pantallas/Vacio.svelte`, `PopComunidad.svelte`, `desglose.ts`, `Defectos.svelte`, `conexiones.ts`, `relicario.ts`, `Elementos.svelte`, `ayudaCapas.ts`, `Expansion.svelte`, `State`, `Automatizacion.svelte`, `Tienda.svelte`, `Escarcha.svelte`, `Logros.svelte`, `estratosLienzo.ts`, `capa4_sim.test.ts`, `formato.ts`, `capa4_sistemas.test.ts`, `defectos_cargas.test.ts`, `Pila.svelte`, `grillas.ts`, `pase.test.ts`, `beta.test.ts`, `balance_capa3.test.ts`, `cielo.svelte.ts`, `pilaVisual.ts`, `package.json`, `ajustes.svelte.ts`, `motorFuego.ts`, `capa4_criticalidad.test.ts`, `ref_node_child_process`, `motor.test.ts`, `capa4.test.ts`, `estadoInicial`, `relicario.test.ts`, `recompensas.test.ts`, `fotos.ts`, `rafaga.test.ts`, `sonido.ts`, `hitos_fundicion.test.ts`, `limpieza.test.ts`, `botones_capa.test.ts`, `seleccion.test.ts`, `motor_requisito.test.ts`, `fallas_carga1.test.ts`, `capa3/fuego.ts`, `guardado.ts`, `capa4_planetas.test.ts`, `linea_base.test.ts`, `leerLog10`, `mantener.test.ts`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.04111338100102145 - nodes in this community are weakly interconnected._
- **Why does `break_infinity.js` connect `core/index.ts` to `pantallas/Vacio.svelte`, `Defectos.svelte`, `conexiones.ts`, `relicario.ts`, `Expansion.svelte`, `State`, `pantallas/Colapso.svelte`, `Automatizacion.svelte`, `Tienda.svelte`, `Escarcha.svelte`, `Logros.svelte`, `Tienda.svelte`, `Estadisticas.svelte`, `capa4_sim.test.ts`, `formato.ts`, `capa4_sistemas.test.ts`, `defectos_cargas.test.ts`, `ref:stylesheet:src/ui/hielo.css`, `ComoFunciona.svelte`, `pase.test.ts`, `beta.test.ts`, `Estratos.svelte`, `ui/defectos.ts`, `Opciones.svelte`, `balance_capa3.test.ts`, `lectores/fuego.ts`, `package.json`, `capa4_criticalidad.test.ts`, `motor.test.ts`, `nebulosa.ts`, `capa4.test.ts`, `relicario.test.ts`, `recompensas.test.ts`, `hitos_fundicion.test.ts`, `limpieza.test.ts`, `Debug.svelte`, `fallas_carga1.test.ts`, `capa3/fuego.ts`, `guardado.ts`, `linea_base.test.ts`, `mantener.test.ts`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `pantallas/Vacio.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.05617283950617284 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `Escarcha.svelte` to `sim_capa3.py`, `conexiones.ts`, `balance_capa3.test.ts`, `recompensas.test.ts`, `capa3/fuego.ts`, `escalado_ignicion.md`, `formato`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._