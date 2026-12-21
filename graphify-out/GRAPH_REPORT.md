# Graph Report - Avalancha  (2026-12-21)

## Corpus Check
- 370 files · ~387,050 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 3603 nodes · 10264 edges · 167 communities (157 shown, 10 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 365 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6cb7f65b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Defectos.svelte
- guardado.ts
- pase.test.ts
- lectores/fuego.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- capa2/defectos.ts
- logros.ts
- core/index.ts
- juego.svelte.ts
- strings/index.ts
- Red.svelte
- Instalar.svelte
- clips.ts
- capa3/fuego.ts
- Estratos.svelte
- PilaVisual
- guias_capa3.test.ts
- play
- Relicario.svelte
- package.json
- Capas.svelte
- Automatizacion.svelte
- miniPilas.ts
- Tienda.svelte
- Prompts 2 a 11
- Escarcha.svelte
- pila.worker.ts
- vitest
- Opciones.svelte
- estratosLienzo.ts
- App.svelte
- Estadisticas.svelte
- Fuego
- ComoFunciona.svelte
- EstratosLienzo
- CFG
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
- pase.test.ts
- capturas-capa2.mjs
- TIPOS
- Capa 1 · Interfaz de la Arena
- infinito.ts
- Tabla.svelte
- historial.ts
- capturas-itch.mjs
- estadisticasAnonimas.ts
- PopComunidad.svelte
- Temple.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- lienzo.ts
- sim_capa2.py
- defectos_cargas.test.ts
- Ayuda.svelte
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- enDefecto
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
- defectos.test.ts
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- medir-estratos.mjs
- medir-capa3.mjs
- ayuda
- estadoInicial
- seleccion.test.ts
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- automat_capas.test.ts
- capturas-visual.mjs
- cursores.mjs
- main.ts
- capturas-ios-app.mjs
- partida50.mjs
- escarcha.ts
- compra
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
- deserializar
- fraccionAngulo
- textos-2.0.py
- pila.md
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- Capa 2 · Relicario de Cristal
- Índice de la documentación
- Temperatura, Motor de Brasas y reparto del calor
- color.ts
- HitosFundicion.svelte
- Vacio.svelte
- Capa 2 · Estratos
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- Pulido · Calor de la pila, dos temperaturas y Temple
- motor_requisito.test.ts
- hitos_autocompradores.md
- Ritmo, balance e implementación
- red_fuego.md
- cuerpoNegro
- ayuda.test.ts
- comprobar.sh
- limite.ts
- Colaborar en Avalancha
- mover1
- Avalancha — instrucciones para Claude Code
- Sí
- cristal.ts
- El Vacío y π
- Logros que son progresión (todas las capas)
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- README.md
- nebulosa_constelacion.md
- Capa 1 · Interfaz de la Arena
- Capa 2 · Defectos
- Capa 2 · Red
- Capa 2 · Cristales e Infinito
- Capa 2 · Escarcha
- Reglas vigentes
- costoCambio

## God Nodes (most connected - your core abstractions)
1. `estadoInicial()` - 105 edges
2. `State` - 100 edges
3. `tick()` - 85 edges
4. `deserializar()` - 80 edges
5. `vitest` - 78 edges
6. `break_infinity.js` - 70 edges
7. `jugar2()` - 70 edges
8. `formato()` - 68 edges
9. `txt` - 56 edges
10. `CFG1` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts
- `La estrella` --references--> `Pila`  [INFERRED]
  docs/capa4/arte.md → src/capas/capa1/render/pila.ts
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

## Communities (167 total, 10 thin omitted)

### Community 0 - "Defectos.svelte"
Cohesion: 0.12
Nodes (28): CARGAS, volverCon(), cfgRq(), COLOR, conCargas, conGrupo2, entrar(), foco (+20 more)

### Community 1 - "guardado.ts"
Cohesion: 0.12
Nodes (15): CLAVE, CODIGO_BETA, COPIA_CADA_MS, COPIA_TOPE, COPIAS, dec(), leerCopias(), MODELO (+7 more)

### Community 2 - "pase.test.ts"
Cohesion: 0.10
Nodes (27): Puerta de la beta (fase 1B), Almacen, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo(), leerAntesDeBeta() (+19 more)

### Community 3 - "lectores/fuego.ts"
Cohesion: 0.27
Nodes (10): esBifurcacion(), brasasEsquirlaFuego(), limitarTermostato(), tVieja(), Plano, deDec(), ent(), pos() (+2 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (52): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+44 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (43): ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar(), comprar_esquirlas() (+35 more)

### Community 7 - "capa2/defectos.ts"
Cohesion: 0.20
Nodes (22): energiaPorGrano(), abierto(), cargas1(), cascadaX(), coloresX(), colorSinEfecto(), densidadFija(), densidadX() (+14 more)

### Community 8 - "logros.ts"
Cohesion: 0.05
Nodes (47): ANILLO3, NIVEL_MAX_RED, paletaBase(), capasAyuda(), GRANOS, { id }, activa, avisar (+39 more)

### Community 9 - "core/index.ts"
Cohesion: 0.08
Nodes (50): Progreso fuera de línea (las dos capas), Cómo quedó (fase 6, beta), Capa 2 (Fuego, en beta), break_infinity.js, CFG1, Config1, Curva, MUTACIONES (+42 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.07
Nodes (51): MarcaBeta, historialVacio(), log10E(), registrar(), Aviso, avisoActivo(), uiMs(), abandonarDefectoYa() (+43 more)

### Community 11 - "strings/index.ts"
Cohesion: 0.06
Nodes (41): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), svelte, Moneda, Via, MARCAS, max, s, teq (+33 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (47): ancho, ARG_FUEGO, ARG_HIELO, arrastro, bifurca, caja, centro, COLORES (+39 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.05
Nodes (48): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), exportar() (+40 more)

### Community 14 - "clips.ts"
Cohesion: 0.09
Nodes (30): RITMO_MAX, BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS (+22 more)

### Community 15 - "capa3/fuego.ts"
Cohesion: 0.05
Nodes (84): En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, Hecho (2026-11-30, rama `julian/hitos-fundicion`), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), Cómo quedó (fase 3, beta), Fase 9 (beta), escaladoPermeabilidad(), ABRE (+76 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.07
Nodes (32): abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel(), conPieza() (+24 more)

### Community 17 - "PilaVisual"
Cohesion: 0.05
Nodes (4): Lienzo, Respuesta, PilaVisual, celdasLlena()

### Community 18 - "guias_capa3.test.ts"
Cohesion: 0.11
Nodes (16): EFECTOS, FONDOS, MARCOS, PALETAS, en, es, MecTxt, N (+8 more)

### Community 19 - "play"
Cohesion: 0.14
Nodes (8): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog()

### Community 20 - "Relicario.svelte"
Cohesion: 0.07
Nodes (29): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+21 more)

### Community 21 - "package.json"
Cohesion: 0.05
Nodes (42): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+34 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.06
Nodes (38): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+30 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.09
Nodes (14): MODOS, Cantidad, activa, CANTIDADES, COLOR, columnas, HITO_DE, pestanas (+6 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.06
Nodes (39): leerFotos(), ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar() (+31 more)

### Community 25 - "Tienda.svelte"
Cohesion: 0.10
Nodes (38): abierta(), automatica(), cerrada, claveAuto(), compra(), enTienda, filas, items (+30 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.07
Nodes (41): brilloEscarcha(), esquirlasAlRomper(), faltaRuptura(), puntoRuptura(), alcance, CELDAS, crece(), D (+33 more)

### Community 28 - "pila.worker.ts"
Cohesion: 0.07
Nodes (27): adentro, bin, fotos, granos, pila, radio, TAMANOS, Grilla (+19 more)

### Community 29 - "vitest"
Cohesion: 0.09
Nodes (25): vitest, campoInvalido(), Partida, serializar(), AvisoComunidad, leerAviso(), Contadores, partida() (+17 more)

### Community 30 - "Opciones.svelte"
Cohesion: 0.06
Nodes (35): colorLluvia, REDES, AVISOS, capaDe(), desbloqueados(), elegido(), logroDe(), activa (+27 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (25): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+17 more)

### Community 32 - "App.svelte"
Cohesion: 0.08
Nodes (20): accion(), alInf, alta, arrastre, comp, conFundir, def, entrando (+12 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.07
Nodes (29): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+21 more)

### Community 36 - "ComoFunciona.svelte"
Cohesion: 0.09
Nodes (22): ACENTO, actual, avalanchas, caja, capa, capa2(), costoAnillo(), capaElegida (+14 more)

### Community 37 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 38 - "CFG"
Cohesion: 0.09
Nodes (19): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos (+11 more)

### Community 39 - "escalado_ignicion.md"
Cohesion: 0.08
Nodes (20): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3), Escarcha eterna (Frío con fuego), Fase 11 (auditoría), Cómo quedó (fase 3, solo en la beta), La Fundición (+12 more)

### Community 40 - "ayudaCapas.ts"
Cohesion: 0.18
Nodes (11): Iconos y paneles, DEFECTOS_11, proximoHito(), CapaAyuda, d(), e(), lista(), Mecanica (+3 more)

### Community 41 - "ayudas.svelte.ts"
Cohesion: 0.14
Nodes (27): umbralLog10(), anillos(), caudal(), costoCaudal(), costoColor(), densidad(), produccion(), cuadro() (+19 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.07
Nodes (35): Puñado, bajar(), cajaAlto, cajaAncho, comp, dedos, distancia(), Efecto (+27 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (17): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+9 more)

### Community 44 - "INDICE.md"
Cohesion: 0.15
Nodes (4): Antes de empezar: migración de partidas, Espacio-tiempo (mitad de la capa), Planetas (antes, las reliquias), Arquitectura

### Community 45 - "red.ts"
Cohesion: 0.08
Nodes (56): Cómo quedó la Ignición (fase 10, solo en la beta), Cómo quedó (fase 1A, para todos, sin la marca de beta), precioLog10(), Config2, Defecto, defectosCompletos(), abrirEstrato(), abrirLlenos() (+48 more)

### Community 46 - "banda"
Cohesion: 0.24
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 47 - "Colapso.svelte"
Cohesion: 0.08
Nodes (22): A, camino(), CURVAS, cx, cy, D, EJ, foto (+14 more)

### Community 48 - "motorPagina.ts"
Cohesion: 0.09
Nodes (44): En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), cicloCargas(), enfriandoEf(), calentar(), calorPila(), cambiarModo() (+36 more)

### Community 49 - "l10"
Cohesion: 0.11
Nodes (5): Arena, costo_arena(), l10(), quad(), sin_color()

### Community 50 - "optica.test.ts"
Cohesion: 0.13
Nodes (22): Implementado (fase 8, 2026-12-01), opticaCargas(), estadoPieza(), SECTORES, algunaPieza(), apuntarEspejo(), comprarPieza(), costoOptica() (+14 more)

### Community 51 - "desglose.ts"
Cohesion: 0.15
Nodes (32): cascadaC(), multAnillos(), multCascada(), multColor(), mutEf(), valor(), aporteEscarcha(), empuje() (+24 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.10
Nodes (18): grado(), color(), COLORES, filas, grado(), guardadas, huecos, inventario (+10 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.ts"
Cohesion: 0.14
Nodes (17): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES, cambiarLado(), densidadHelada(), ecoFrio(), glaciarX() (+9 more)

### Community 55 - "tick"
Cohesion: 0.06
Nodes (47): Automatización (de todo el juego), Panel, Qué se desbloquea, autoActivo(), autoDisponible(), comprimir(), encenderTodo(), puedeComprimir() (+39 more)

### Community 56 - "pase.test.ts"
Cohesion: 0.11
Nodes (24): importar(), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv() (+16 more)

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.24
Nodes (8): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws

### Community 58 - "TIPOS"
Cohesion: 0.29
Nodes (7): migrarRelicario(), leerDefectos(), leerRelicario(), ent(), foto(), leer(), vacia()

### Community 59 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.17
Nodes (10): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación, Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual (+2 more)

### Community 60 - "infinito.ts"
Cohesion: 0.18
Nodes (25): Cómo quedó el Escalado (fase 9, solo en la beta), infinitoRoto(), enVidrio(), blando(), cerrarInfinito(), cristalesAlInfinito(), cristalesPorSegundo(), enElOptimo() (+17 more)

### Community 61 - "Tabla.svelte"
Cohesion: 0.15
Nodes (19): e, ELEMENTOS, foto, fuertes, grupo(), LLAMA, llama(), NOMBRES (+11 more)

### Community 62 - "historial.ts"
Cohesion: 0.33
Nodes (8): contarAvalancha(), Corrida, Historial, limpiarHistorial(), MAX_CORRIDAS, muestraAvalancha(), num(), nums()

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "estadisticasAnonimas.ts"
Cohesion: 0.33
Nodes (7): finCapa2(), activas(), enviar(), eventosNuevos(), franja(), mirar(), sinRastreo()

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.25
Nodes (11): avisoVacio(), CADA_S, contar(), mostrado(), seg(), toca(), VECES, hayCartel() (+3 more)

### Community 66 - "Temple.svelte"
Cohesion: 0.08
Nodes (23): costo, s, solas, { chico = false }, enf, f, modo(), n2() (+15 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "lienzo.ts"
Cohesion: 0.18
Nodes (12): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, ALTURA_DE_COLOR, brillo() (+4 more)

### Community 70 - "sim_capa2.py"
Cohesion: 0.09
Nodes (18): addlog(), do_shop(), esq_items(), infinity_reward(), pick_relic(), play_arena(), precio(), primeros() (+10 more)

### Community 71 - "defectos_cargas.test.ts"
Cohesion: 0.18
Nodes (19): En el juego (fase 8, 2026-11-26, solo en la beta), baseAnillo(), cargasCompletas(), cascadaCExtra(), colorSX(), completo(), cristalesVidrioLog10(), densidadExtra() (+11 more)

### Community 72 - "Ayuda.svelte"
Cohesion: 0.16
Nodes (18): Guías, a, anillo, caja, cerrar(), clave, rotulo, t (+10 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.16
Nodes (10): TIPOS, cdp(), edge, errores, espera(), ev(), medir(), [modo, origen, archivo, out = '.', ahorro = 'normal'] (+2 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "enDefecto"
Cohesion: 0.18
Nodes (20): cargaActual(), cargaHecha(), cargasAbiertas(), conReintento(), enDefecto(), falta(), metaAlcanzada(), metaLog10() (+12 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 78 - "relicario.ts"
Cohesion: 0.08
Nodes (61): Fusión, Inventario, Cómo quedó (fase 7, beta), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), 2026-11-30, Estado (2026-12-02), engarzarSel() (+53 more)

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

### Community 89 - "defectos.test.ts"
Cohesion: 0.16
Nodes (9): DefectoId, DEFECTOS, entrarDefecto(), avanzada(), base, conFuego(), D14, D58 (+1 more)

### Community 90 - "mantener.test.ts"
Cohesion: 0.18
Nodes (11): DOBLE_MS, espera(), mantener(), cortar(), down(), move(), paso(), PASO_MIN_MS (+3 more)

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

### Community 95 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 98 - "estadoInicial"
Cohesion: 0.06
Nodes (35): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Capa, CAPAS, Clave (+27 more)

### Community 99 - "seleccion.test.ts"
Cohesion: 0.29
Nodes (4): gota(), mezcla(), SALTO_MS, Seleccion

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.18
Nodes (11): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+3 more)

### Community 101 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "automat_capas.test.ts"
Cohesion: 0.17
Nodes (14): AUTOS_BETA, COMPRAS_AUTO, EN_ORDEN, GrupoAuto, GRUPOS_AUTO, gruposVisibles(), tiene(), ve() (+6 more)

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.10
Nodes (17): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+9 more)

### Community 106 - "main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.20
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "escarcha.ts"
Cohesion: 0.20
Nodes (20): Etapas 3 y 4 (fase 7, beta), costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), deshielo(), escarchaActiva(), escarchaEterna() (+12 more)

### Community 110 - "compra"
Cohesion: 0.25
Nodes (16): comprar(), pulirSel(), tomar(), tomar(), avalancha(), campana(), compra(), compresion() (+8 more)

### Community 111 - "formato"
Cohesion: 0.08
Nodes (31): esq(), hayTermo, prox, s, T, termo, th, POR_DECADA (+23 more)

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 115 - "motor.test.ts"
Cohesion: 0.16
Nodes (25): Cómo quedó el Motor (fase 4, beta), abiertos(), desenrollar(), elegirReparto(), etapaMotor(), fraccionAngulo(), moverBorde(), partes() (+17 more)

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
Cohesion: 0.20
Nodes (16): abrir(), ACORDES, aplicarVolumen(), arenita(), azar(), Capa, CAPAS, componer() (+8 more)

### Community 120 - "ref_estratos.py"
Cohesion: 0.38
Nodes (4): caso(), cortar(), Fin, P_s0()

### Community 121 - "marcos.ts"
Cohesion: 0.18
Nodes (10): dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), Toma, conMarco(), css() (+2 more)

### Community 122 - "deserializar"
Cohesion: 0.14
Nodes (19): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar, Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable) (+11 more)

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

### Community 128 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.40
Nodes (5): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 130 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.33
Nodes (6): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 131 - "color.ts"
Cohesion: 0.23
Nodes (12): aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), DRAPER, xyzCuerpoNegro(), dibujarEspectro() (+4 more)

### Community 132 - "HitosFundicion.svelte"
Cohesion: 0.16
Nodes (12): HITOS, HITOS_HECHOS, LISTA_HITOS, desde, f, ganados, lista, p (+4 more)

### Community 133 - "Vacio.svelte"
Cohesion: 0.15
Nodes (12): lienzo(), bien, BRILLO, foto, GEOMETRIAS, pintar(), R, S (+4 more)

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

### Community 138 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.50
Nodes (4): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.27
Nodes (7): requisitoSector(), Sector, fichaSector(), COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector(), vuelta()

### Community 140 - "hitos_autocompradores.md"
Cohesion: 0.12
Nodes (12): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Pulido · Defectos con giro, Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2, Pulido · El Motor: la página de la capa (+4 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (4): Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "red_fuego.md"
Cohesion: 0.17
Nodes (9): Las liberaciones (se abren en momentos distintos), Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo, Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego (+1 more)

### Community 143 - "cuerpoNegro"
Cohesion: 0.24
Nodes (9): m, MAQUETAS, paso, T, cuerpoNegro(), FUENTE, PAPEL, papel() (+1 more)

### Community 144 - "ayuda.test.ts"
Cohesion: 0.22
Nodes (8): POR_MEMORIA, COMPRAS_ESQUIRLAS, Entrada, entrada(), lista, DEL_JUEGO, todo(), vistosTodos

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 148 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 149 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 150 - "Sí"
Cohesion: 0.11
Nodes (16): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella, La luz, Líneas, escalas y retículas, Paleta (`render/tokens.ts`), Prohibido (+8 more)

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
Cohesion: 0.29
Nodes (7): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Inicio, Logros, Revelado progresivo (`revelado` en config), Tienda

### Community 161 - "Capa 2 · Defectos"
Cohesion: 0.40
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 162 - "Capa 2 · Red"
Cohesion: 0.40
Nodes (5): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

### Community 163 - "Capa 2 · Cristales e Infinito"
Cohesion: 0.67
Nodes (3): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4)

### Community 164 - "Capa 2 · Escarcha"
Cohesion: 0.67
Nodes (3): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

### Community 165 - "Reglas vigentes"
Cohesion: 0.67
Nodes (3): Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes)

### Community 166 - "costoCambio"
Cohesion: 1.00
Nodes (3): lado(), costoCambio(), puedeCambiarLado()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `guardado.ts`, `pase.test.ts`, `capa2/defectos.ts`, `core/index.ts`, `juego.svelte.ts`, `capa3/fuego.ts`, `guias_capa3.test.ts`, `package.json`, `Automatizacion.svelte`, `miniPilas.ts`, `Tienda.svelte`, `pila.worker.ts`, `estratosLienzo.ts`, `App.svelte`, `ayudas.svelte.ts`, `red.ts`, `motorPagina.ts`, `optica.test.ts`, `desglose.ts`, `bifurcaciones.ts`, `tick`, `pase.test.ts`, `historial.ts`, `estadisticasAnonimas.ts`, `lienzo.ts`, `defectos_cargas.test.ts`, `motorFuego.ts`, `relicario.ts`, `ref_node_fs`, `defectos.test.ts`, `mantener.test.ts`, `estadoInicial`, `seleccion.test.ts`, `automat_capas.test.ts`, `formato`, `motor.test.ts`, `rafaga.test.ts`, `marcos.ts`, `botones_capa.test.ts`, `color.ts`, `HitosFundicion.svelte`, `motor_requisito.test.ts`, `ayuda.test.ts`, `limite.ts`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Defectos.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.11827956989247312 - nodes in this community are weakly interconnected._
- **Why does `autoDisponible()` connect `tick` to `core/index.ts`, `juego.svelte.ts`, `capa3/fuego.ts`, `Estratos.svelte`, `Tienda.svelte`, `App.svelte`, `ComoFunciona.svelte`, `ayudas.svelte.ts`, `red.ts`, `motorPagina.ts`, `optica.test.ts`, `infinito.ts`, `estadoInicial`, `automat_capas.test.ts`, `formato`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `guardado.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1225071225071225 - nodes in this community are weakly interconnected._
- **Why does `Qué se desbloquea` connect `tick` to `red.ts`, `sim_capa2.py`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._