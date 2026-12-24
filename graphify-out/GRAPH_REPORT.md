# Graph Report - Avalancha  (2026-12-23)

## Corpus Check
- 393 files · ~419,387 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 3941 nodes · 11387 edges · 169 communities (158 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 397 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1b64d538`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sim_capa4.py
- tope.test.ts
- ajustes
- desglose.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- Defectos.svelte
- snapshots.mjs
- guardado.ts
- juego.svelte.ts
- ayudas.svelte.ts
- Red.svelte
- Instalar.svelte
- clips.ts
- capa4.test.ts
- Estratos.svelte
- PilaVisual
- ayudaCapas.ts
- play
- pantallas/Colapso.svelte
- capturas-2.0.mjs
- Capas.svelte
- Automatizacion.svelte
- miniPilas.ts
- formulas.ts
- Prompts 2 a 11
- Escarcha.svelte
- pila.worker.ts
- Estrella
- Logros.svelte
- estratosLienzo.ts
- optica.test.ts
- Estadisticas.svelte
- Debug.svelte
- Fuego
- Tabla.svelte
- escarcha_reliquias.test.ts
- Progreso
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- Lienzo
- defectos_cargas.test.ts
- Pila.svelte
- json
- bucle_y_balance.md
- en.ts
- PaseItch.svelte
- Colapso.svelte
- capa3/fuego.ts
- sim_capa2.py
- historial.ts
- ComoFunciona.svelte
- relicario.ts
- probe.py
- bifurcaciones.test.ts
- balance_capa3.test.ts
- core/index.ts
- capturas-capa2.mjs
- estratos.ts
- capa3/fuego.ts
- limite.ts
- capa2/defectos.ts
- red.ts
- capturas-itch.mjs
- Capa 2 · Interfaz de Cristalización
- PopComunidad.svelte
- pilaVisual.ts
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- recompensas.test.ts
- Entrada.svelte
- package.json
- strings/index.ts
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- Vacio.svelte
- compilerOptions
- capturas-colapso.mjs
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
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- devDependencies
- medir-capa3.mjs
- Arena
- src/main.ts
- scripts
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
- Capa 2 · Bucle, producción y balance
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- abiertos
- Vigia
- escalado.test.ts
- fraccionAngulo
- textos-2.0.py
- medir-estratos.mjs
- Endgame: cuatro mecánicas nuevas
- ref_node_fs
- migraciones.test.ts
- Índice de la documentación
- Jugador
- color.ts
- Pila
- estrella.ts
- ref_estratos.py
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- resumen.ts
- motor_requisito.test.ts
- conexiones.ts
- Ritmo, balance e implementación
- Arquitectura: mapa, deuda y objetivo
- Estilo: visual, sonido, accesibilidad y textos
- Capa 2 · Estratos
- comprobar.sh
- leerRelicario
- Colaborar en Avalancha
- En el juego (fase 8, 2026-11-26, solo en la beta)
- La Red de fuego
- Sí
- cristal.ts
- precioFuego
- Capa 1 · La pila (física y pila visual)
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- INDICE.md
- Automatización (de todo el juego)
- README.md
- miniPila
- Pulido · El mapa: cómo se entrelaza todo
- Escalado e Ignición
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- caraReliquia
- Pulido · Bifurcaciones fuego o hielo
- Tienda.svelte
- INDICE.md

## God Nodes (most connected - your core abstractions)
1. `estadoInicial()` - 111 edges
2. `State` - 107 edges
3. `tick()` - 90 edges
4. `deserializar()` - 85 edges
5. `vitest` - 81 edges
6. `break_infinity.js` - 77 edges
7. `jugar2()` - 71 edges
8. `formato()` - 70 edges
9. `CFG1` - 59 edges
10. `txt` - 59 edges

## Surprising Connections (you probably didn't know these)
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts
- `Qué es` --references--> `finCapa2()`  [INFERRED]
  docs/capa2/bucle_y_balance.md → src/capas/capa2/infinito.ts
- `Cómo se abren` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/bifurcaciones.md → src/capas/capa3/fuego.ts
- `Reglas al implementar` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/principios.md → src/capas/capa3/fuego.ts
- `Puñado` --references--> `punado()`  [INFERRED]
  docs/capa1/economia.md → src/core/tick.ts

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

## Communities (169 total, 11 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.05
Nodes (41): hm(), ablandar(), acomodar(), bot_vacio(), brasas(), buy_casc(), buy_mut(), cargar() (+33 more)

### Community 1 - "tope.test.ts"
Cohesion: 0.13
Nodes (18): Almacen, entrarBeta(), leerAntesDeBeta(), volverDeBeta(), cargar(), COPIA_TOPE, copiarAntesDeCapa4(), guardar() (+10 more)

### Community 2 - "ajustes"
Cohesion: 0.26
Nodes (9): finCapa2(), GOATCOUNTER, ajustes, activas(), enviar(), eventosNuevos(), franja(), mirar() (+1 more)

### Community 3 - "desglose.ts"
Cohesion: 0.17
Nodes (35): cascadaC(), caudal(), multAnillos(), multCascada(), multColor(), mutEf(), partesV(), produccion() (+27 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (55): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+47 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (45): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+37 more)

### Community 7 - "Defectos.svelte"
Cohesion: 0.10
Nodes (37): cargaHecha(), cargasAbiertas(), completo(), falta(), puedeEntrar(), volverCon(), factoresRuptura(), cfgRq() (+29 more)

### Community 8 - "snapshots.mjs"
Cohesion: 0.12
Nodes (13): adentro, bin, fotos, granos, pila, radio, TAMANOS, CENTRO (+5 more)

### Community 9 - "guardado.ts"
Cohesion: 0.09
Nodes (35): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), Antes del 2026-11-30, esBifurcacion(), brasasEsquirlaFuego() (+27 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.05
Nodes (62): Guías, logrosConPremio(), MarcaBeta, instantanea(), avisoActivo(), uiMs(), a, anillo (+54 more)

### Community 11 - "ayudas.svelte.ts"
Cohesion: 0.12
Nodes (38): Las liberaciones (se abren en momentos distintos), Cómo quedó (fase 3, beta), umbralLog10(), anillos(), densidad(), cuadro(), efectoCompra(), esq() (+30 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (54): aDibujo(), ancho, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca, caja (+46 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.05
Nodes (47): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), exportar() (+39 more)

### Community 14 - "clips.ts"
Cohesion: 0.14
Nodes (21): BRILLO, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer(), correr() (+13 more)

### Community 15 - "capa4.test.ts"
Cohesion: 0.10
Nodes (27): ignicion(), colapsar(), colapsoAutoListo, compresionNucleo(), entrarCapa4(), masaAlColapsar(), masaColapso(), proximoColapso() (+19 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.07
Nodes (34): MejoraEstrato, abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel() (+26 more)

### Community 17 - "PilaVisual"
Cohesion: 0.08
Nodes (4): Dibujo, Respuesta, PilaVisual, C

### Community 18 - "ayudaCapas.ts"
Cohesion: 0.05
Nodes (46): Progreso fuera de línea (las dos capas), Hecho (2026-11-30, rama `julian/hitos-fundicion`), POR_MEMORIA, MUTACIONES, DEFECTOS_11, fueraDeLinea(), fueraDeLineaPasos(), topeHoras() (+38 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (16): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog() (+8 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.06
Nodes (35): A, abierta, actual, alto, ANCHO, brillo, colapsoDe(), da() (+27 more)

### Community 21 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.05
Nodes (36): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+28 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (30): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), AUTOS_BETA, Cantidad, COMPRAS_AUTO, EN_ORDEN, GrupoAuto (+22 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.09
Nodes (30): ALTO, ANCHO, anillos(), azar(), cache, circulo(), cola, dibujar() (+22 more)

### Community 25 - "formulas.ts"
Cohesion: 0.12
Nodes (42): Cómo quedó (fase 6, beta), Capa 2 (Fuego, en beta), cascadaEf(), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva() (+34 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (53): Cómo quedó el Escalado (fase 9, solo en la beta), costoMejoraEscarcha(), crecerEscarcha(), crecimientoEscarcha(), escarchaActiva(), escarchaEterna(), esquirlasPorSegundo(), factoresCrecimiento() (+45 more)

### Community 28 - "pila.worker.ts"
Cohesion: 0.18
Nodes (10): Grilla, GRILLA_INICIAL, GrillaId, grillaPorId(), GRILLAS, cargar(), fotos, libres (+2 more)

### Community 30 - "Logros.svelte"
Cohesion: 0.03
Nodes (93): CARGAS, brillo, { lista, ver }, ESCENAS, paletaBase(), COLORES_DALTONISMO, EFECTOS, FONDOS (+85 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.05
Nodes (38): ALTO, ANCHO, armarMuro(), Banda, banda(), BANDAS, capacidad(), Embudo (+30 more)

### Community 32 - "optica.test.ts"
Cohesion: 0.10
Nodes (28): Implementado (fase 8, 2026-12-01), precioLog10(), opticaCargas(), costoMejoraEscarchaLog10(), costoTexto(), costoHornoLog10(), costoRefrigeranteLog10(), ritmoAuto() (+20 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.05
Nodes (37): ayuda(), down(), focus(), leave(), mostrar(), ocultar(), FUENTES_V, abiertos (+29 more)

### Community 34 - "Debug.svelte"
Cohesion: 0.18
Nodes (8): IDS, finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos, saltar()

### Community 36 - "Tabla.svelte"
Cohesion: 0.09
Nodes (32): lienzo(), e, ELEMENTOS, foto, fuertes, grupo(), LLAMA, nh (+24 more)

### Community 37 - "escarcha_reliquias.test.ts"
Cohesion: 0.12
Nodes (12): autoDisponible(), encenderTodo(), memoria(), AUTOS_BETA, MARCA, vuelta(), caliente(), conFuego() (+4 more)

### Community 38 - "Progreso"
Cohesion: 0.08
Nodes (24): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Puerta de la beta (fase 1B), Los 7 principios (+16 more)

### Community 39 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 41 - "defectos_cargas.test.ts"
Cohesion: 0.05
Nodes (30): DefectoId, DEFECTOS, entrarDefecto(), migrarRelicario(), MODOS, fundir(), serializar(), beta() (+22 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.04
Nodes (51): bajar(), cajaAlto, cajaAncho, comp, dedos, distancia(), Efecto, efecto() (+43 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "bucle_y_balance.md"
Cohesion: 0.12
Nodes (13): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla, Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos (+5 more)

### Community 45 - "en.ts"
Cohesion: 0.12
Nodes (10): en, es, MecTxt, N, NodoTxt, MECANICAS, avanzada, FUENTES (+2 more)

### Community 46 - "PaseItch.svelte"
Cohesion: 0.11
Nodes (24): aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv(), LARGO_MAX_URL (+16 more)

### Community 47 - "Colapso.svelte"
Cohesion: 0.08
Nodes (27): A, EJ, foto, g(), gana, H, largo(), MARCAS (+19 more)

### Community 48 - "capa3/fuego.ts"
Cohesion: 0.06
Nodes (56): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Pulido · Calor de la pila, dos temperaturas y Temple, En el juego (2026-12-01), Estado (2026-12-23) (+48 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.08
Nodes (18): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic() (+10 more)

### Community 50 - "historial.ts"
Cohesion: 0.28
Nodes (11): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+3 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.07
Nodes (33): umbralDe(), mantener(), brilloEscarcha(), esquirlasAlRomper(), tipAporte(), conGravedad(), bono(), multiplica() (+25 more)

### Community 52 - "relicario.ts"
Cohesion: 0.04
Nodes (115): Fusión, Inventario, Cómo quedó (fase 7, beta), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), cerrarInfinito(), armada, casilleros (+107 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.test.ts"
Cohesion: 0.12
Nodes (26): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada() (+18 more)

### Community 55 - "balance_capa3.test.ts"
Cohesion: 0.07
Nodes (58): 2026-11-30, autoActivo(), comprimir(), puedeComprimir(), ultimaCompresion(), enInfinito(), comprar(), comprarTodo() (+50 more)

### Community 56 - "core/index.ts"
Cohesion: 0.07
Nodes (46): break_infinity.js, CFG1, Config1, Curva, MutId, congelada(), INFINITO, infinitoRoto() (+38 more)

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 58 - "estratos.ts"
Cohesion: 0.14
Nodes (27): Cómo quedó la Ignición (fase 10, solo en la beta), deshielo(), abrirEstrato(), abrirLlenos(), costoAbrir(), crecerEstratos(), CURVA, empuje() (+19 more)

### Community 59 - "capa3/fuego.ts"
Cohesion: 0.15
Nodes (21): En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), cargasCompletas(), ABRE, avanzarVuelta(), calor(), calorProduccionLog10(), comprarRefrigerante(), costoRefrigerante() (+13 more)

### Community 60 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 61 - "capa2/defectos.ts"
Cohesion: 0.17
Nodes (22): energiaPorGrano(), abierto(), baseAnillo(), cascadaCExtra(), cascadaX(), coloresX(), cristalesVidrioLog10(), defectosCompletos() (+14 more)

### Community 62 - "red.ts"
Cohesion: 0.19
Nodes (20): bajoHielo(), comprar(), oculto(), pulso(), vistas, abierto(), ABRE_RED, ANILLO3 (+12 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "Capa 2 · Interfaz de Cristalización"
Cohesion: 0.40
Nodes (5): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.21
Nodes (16): Partida, Historial, AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado() (+8 more)

### Community 66 - "pilaVisual.ts"
Cohesion: 0.17
Nodes (13): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, ALTURA_DE_COLOR, brillo() (+5 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "recompensas.test.ts"
Cohesion: 0.12
Nodes (25): Cómo quedó (fase 1A, para todos, sin la marca de beta), costoAbrirLog10(), costoMejora(), costoMejoraLog10(), mejorarEstrato(), mejorarEstratosSolo(), puedeMejorar(), anillo() (+17 more)

### Community 70 - "Entrada.svelte"
Cohesion: 0.15
Nodes (8): exp(), noSeEscribio, preguntar, tabla, alCuerpo(), { T, titulo, tabla, si, no, aceptar, cerrar, error = '' }, SHADERS_ESTRELLA, canalCon()

### Community 71 - "package.json"
Cohesion: 0.22
Nodes (10): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, name, private, type, version (+2 more)

### Community 72 - "strings/index.ts"
Cohesion: 0.05
Nodes (46): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), svelte, UMBRALES_TEMPLE, Moneda, Via, MARCAS, max, s (+38 more)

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
Cohesion: 0.09
Nodes (19): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, bien, foto (+11 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 78 - "capturas-colapso.mjs"
Cohesion: 0.20
Nodes (7): playwright-core@^1.65.1, playwright-core, enIgnicion(), fallas, MITAD, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_colapso', solo]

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

### Community 90 - "mantener.test.ts"
Cohesion: 0.16
Nodes (12): NIVEL_MAX_RED, DOBLE_MS, espera(), mantener(), cortar(), down(), move(), paso() (+4 more)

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

### Community 95 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1, typescript@^7.0.2, vite@^8.3.8, vitest@^5.1.0, @sveltejs/vite-plugin-svelte, typescript (+1 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "Arena"
Cohesion: 0.17
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 98 - "src/main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 99 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, test, test:capa2, test:capa3, typecheck, zip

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
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "beta.test.ts"
Cohesion: 0.10
Nodes (23): DISCORD, ITCH, MAIL, SITIO, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, hashCodigo() (+15 more)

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
Cohesion: 0.09
Nodes (28): vitest, Capa, CAPAS, Clave, NUCLEO, Clave, conservadas(), permanentes() (+20 more)

### Community 111 - "formato"
Cohesion: 0.09
Nodes (23): POR_DECADA, BANDA, binario(), cientifica(), CUADROS, dec(), exponente(), grupo() (+15 more)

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
Cohesion: 0.18
Nodes (18): Cómo quedó el Motor (fase 4, beta), desenrollar(), elegirReparto(), etapaMotor(), moverBorde(), partes(), ponerBorde(), ponerParte() (+10 more)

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
Cohesion: 0.17
Nodes (28): tomar(), abrir(), ACORDES, aplicarVolumen(), arenita(), avalancha(), azar(), campana() (+20 more)

### Community 120 - "abiertos"
Cohesion: 0.50
Nodes (8): abiertos(), actual(), agarrar(), arrastrar(), guardar(), pasoPct(), ponerPct(), teclaBorde()

### Community 121 - "Vigia"
Cohesion: 0.16
Nodes (9): capicua(), Contadores, contadoresVacios(), monocromo(), num(), transicion(), Vigia, volviste() (+1 more)

### Community 122 - "escalado.test.ts"
Cohesion: 0.12
Nodes (16): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor, COMPRAS_ESQUIRLAS (+8 more)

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

### Community 127 - "ref_node_fs"
Cohesion: 0.12
Nodes (15): abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'] (+7 more)

### Community 128 - "migraciones.test.ts"
Cohesion: 0.32
Nodes (5): VERSION, LIMPIEZAS, Migracion, MIGRACIONES, migrar()

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 131 - "color.ts"
Cohesion: 0.28
Nodes (13): gris(), aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro() (+5 more)

### Community 132 - "Pila"
Cohesion: 0.43
Nodes (3): Pila, pilaDe(), calcular()

### Community 133 - "estrella.ts"
Cohesion: 0.16
Nodes (14): nucleo, pintar, BRILLO, CALOR, crearEstrella(), Foto, lineal(), luz() (+6 more)

### Community 134 - "ref_estratos.py"
Cohesion: 0.38
Nodes (4): caso(), cortar(), Fin, P_s0()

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
Cohesion: 0.11
Nodes (20): colorLluvia, dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), Toma, desdeFoto() (+12 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.70
Nodes (3): COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "conexiones.ts"
Cohesion: 0.13
Nodes (28): En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, Fase 9 (beta), tipRefrigerante(), brasasAlFundir(), flujoFuego(), fundirVidrio(), hornoEncendido() (+20 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.18
Nodes (9): Lo que da el simulador (2026-12-23), Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas), Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior) (+1 more)

### Community 142 - "Arquitectura: mapa, deuda y objetivo"
Cohesion: 0.40
Nodes (5): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo

### Community 143 - "Estilo: visual, sonido, accesibilidad y textos"
Cohesion: 0.40
Nodes (5): Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 144 - "Capa 2 · Estratos"
Cohesion: 0.33
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "leerRelicario"
Cohesion: 0.70
Nodes (5): leerRelicario(), ent(), foto(), leer(), vacia()

### Community 148 - "En el juego (fase 8, 2026-11-26, solo en la beta)"
Cohesion: 0.50
Nodes (3): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, En el juego (fase 8, 2026-11-26, solo en la beta)

### Community 149 - "La Red de fuego"
Cohesion: 0.50
Nodes (4): Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego

### Community 150 - "Sí"
Cohesion: 0.11
Nodes (17): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+9 more)

### Community 152 - "precioFuego"
Cohesion: 0.67
Nodes (4): precioFuego(), requisitoSector(), pendiente(), siguienteFuego()

### Community 153 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.67
Nodes (3): Capa 1 · La pila (física y pila visual), Física real que sostiene la economía, Pila visual

### Community 156 - "INDICE.md"
Cohesion: 0.12
Nodes (11): Escarcha eterna (Frío con fuego), Fase 11 (auditoría), Cómo quedó (fase 3, solo en la beta), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Pulido · Defectos con giro, Pulido · Limpieza (+3 more)

### Community 157 - "Automatización (de todo el juego)"
Cohesion: 0.67
Nodes (3): Automatización (de todo el juego), Panel, Qué se desbloquea

### Community 159 - "miniPila"
Cohesion: 0.60
Nodes (3): miniPila(), quieta(), salir()

### Community 160 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 161 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 162 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 163 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (3): Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 165 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 177 - "Tienda.svelte"
Cohesion: 0.12
Nodes (19): abierta(), automatica(), cerrada, claveAuto(), compra(), enTienda, filas, items (+11 more)

### Community 178 - "INDICE.md"
Cohesion: 0.10
Nodes (10): Antes de empezar: migración de partidas, Espacio-tiempo (mitad de la capa), Logros que son progresión (todas las capas), Reglas, Tipos de recompensa, Planetas (antes, las reliquias), Arquitectura, Reglas vigentes (+2 more)

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `estadoInicial` to `tope.test.ts`, `desglose.ts`, `snapshots.mjs`, `guardado.ts`, `capa4.test.ts`, `ayudaCapas.ts`, `Automatizacion.svelte`, `pila.worker.ts`, `Logros.svelte`, `estratosLienzo.ts`, `optica.test.ts`, `escarcha_reliquias.test.ts`, `defectos_cargas.test.ts`, `en.ts`, `PaseItch.svelte`, `capa3/fuego.ts`, `historial.ts`, `relicario.ts`, `bifurcaciones.test.ts`, `balance_capa3.test.ts`, `core/index.ts`, `estratos.ts`, `limite.ts`, `PopComunidad.svelte`, `pilaVisual.ts`, `recompensas.test.ts`, `package.json`, `strings/index.ts`, `motorFuego.ts`, `ref_node_child_process`, `mantener.test.ts`, `devDependencies`, `beta.test.ts`, `formato`, `capa3/fuego.ts`, `rafaga.test.ts`, `escalado.test.ts`, `ref_node_fs`, `migraciones.test.ts`, `color.ts`, `estrella.ts`, `resumen.ts`, `motor_requisito.test.ts`, `conexiones.ts`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.04642313546423135 - nodes in this community are weakly interconnected._
- **Why does `formato()` connect `ayudas.svelte.ts` to `Motor.svelte`, `Defectos.svelte`, `guardado.ts`, `juego.svelte.ts`, `Red.svelte`, `Estratos.svelte`, `Capas.svelte`, `Automatizacion.svelte`, `Escarcha.svelte`, `Logros.svelte`, `optica.test.ts`, `Estadisticas.svelte`, `Pila.svelte`, `PaseItch.svelte`, `ComoFunciona.svelte`, `relicario.ts`, `balance_capa3.test.ts`, `strings/index.ts`, `formato`, `resumen.ts`, `conexiones.ts`, `Tienda.svelte`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `tope.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12962962962962962 - nodes in this community are weakly interconnected._
- **Why does `En el código (fase 5, solo en la beta)` connect `conexiones.ts` to `sim_capa3.py`, `Estratos.svelte`, `optica.test.ts`, `estratos.ts`, `INDICE.md`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._