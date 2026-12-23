# Graph Report - Avalancha  (2026-12-23)

## Corpus Check
- 383 files · ~401,517 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 3703 nodes · 10665 edges · 181 communities (169 shown, 12 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 383 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5444e8d5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- optica.test.ts
- guardado.ts
- ajustes
- desglose.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- formulas.ts
- secretos.test.ts
- Defectos.svelte
- juego.svelte.ts
- strings/index.ts
- Red.svelte
- Instalar.svelte
- clips.ts
- PaseItch.svelte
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
- Lienzo
- Logros.svelte
- estratosLienzo.ts
- App.svelte
- Estadisticas.svelte
- math
- Fuego
- Tabla.svelte
- autoDisponible
- Progreso
- INDICE.md
- EstratosLienzo
- tick.ts
- Pila.svelte
- json
- compresion.md
- nivelRed
- ayudaCapas.ts
- Colapso.svelte
- motorPagina.ts
- sim_capa2.py
- estadoInicial
- ComoFunciona.svelte
- RelicarioResumen.svelte
- probe.py
- bifurcaciones.test.ts
- core/index.ts
- guardado.test.ts
- capturas-capa2.mjs
- relicario_engarces.test.ts
- hitos_fundicion.test.ts
- banda
- Tabla.svelte
- historial.ts
- capturas-itch.mjs
- Ayuda.svelte
- PopComunidad.svelte
- Conexiones.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- recompensas.test.ts
- guardar
- infinito.ts
- mover1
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
- pilaVisual.ts
- medir-capa3.mjs
- Arena
- CFG1
- Lamina.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- src/main.ts
- capturas-visual.mjs
- cursores.mjs
- Opciones.svelte
- capturas-ios-app.mjs
- partida50.mjs
- geometrias_capa4.mjs
- deserializar
- formato
- apretarNodo
- arco
- Jugador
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
- ref_node_fs
- limpieza.test.ts
- Índice de la documentación
- serializar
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
- Pulido · Bifurcaciones fuego o hielo
- Pulido · El mapa: cómo se entrelaza todo
- rgbT
- comprobar.sh
- ayuda
- Colaborar en Avalancha
- balance_capa3.test.ts
- anillo3.test.ts
- Sí
- cristal.ts
- El Vacío y π
- capa1/interfaz.md
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- README.md
- PestanasCapa.svelte
- Capa 1 · Interfaz de la Arena
- abiertos
- mantener
- Pulido · Ritmo nuevo (10–12 h activas)
- relicario.test.ts
- Capa 2 · Estratos
- Capa 2 · Red
- exportar
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- logros.md
- compra
- Pulido de la Capa 3 · Principios
- punto
- El Horno y el Vidrio
- espacio_tiempo.md
- ayudas.svelte.ts
- arquitectura.md
- geometrias_centro_capa4.mjs
- CFG3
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
- `Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md)` --references--> `esBeta()`  [INFERRED]
  docs/INDICE.md → src/guardado/guardado.ts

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

## Communities (181 total, 12 thin omitted)

### Community 0 - "optica.test.ts"
Cohesion: 0.10
Nodes (30): Implementado (fase 8, 2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), CARGAS, opticaCargas(), costoTexto(), COMPRAS_ESQUIRLAS, flujoFuego(), magma() (+22 more)

### Community 1 - "guardado.ts"
Cohesion: 0.09
Nodes (22): campoInvalido(), CODIGO_BETA, COPIA_CADA_MS, COPIA_TOPE, COPIAS, dec(), leerCopias(), MODELO (+14 more)

### Community 2 - "ajustes"
Cohesion: 0.18
Nodes (13): finCapa2(), DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, { onclick }, activas() (+5 more)

### Community 3 - "desglose.ts"
Cohesion: 0.16
Nodes (35): cascadaC(), cascadaEf(), multAnillos(), multCascada(), multColor(), mutEf(), valor(), aporteEscarcha() (+27 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.04
Nodes (48): a, ab, ABRE, APERTURA, arrastrando, avisos, brasasOrbita, caja (+40 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (45): l10(), ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar() (+37 more)

### Community 7 - "formulas.ts"
Cohesion: 0.13
Nodes (41): En el juego (fase 8, 2026-11-26, solo en la beta), Exp, GRANOS_MAX, abierto(), baseAnillo(), cargaActual(), cargas1(), cargasCompletas() (+33 more)

### Community 8 - "secretos.test.ts"
Cohesion: 0.15
Nodes (18): ANILLO3, ESCENAS, EFECTOS, FONDOS, MARCOS, PALETAS, REDES, CAPAS (+10 more)

### Community 9 - "Defectos.svelte"
Cohesion: 0.11
Nodes (32): cargaHecha(), cargasAbiertas(), falta(), puedeEntrar(), volverCon(), cfgRq(), COLOR, conCargas (+24 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.07
Nodes (40): Reglas vigentes, entrar(), MarcaBeta, instantanea(), avisoActivo(), uiMs(), abandonarDefectoYa(), arrancar() (+32 more)

### Community 11 - "strings/index.ts"
Cohesion: 0.06
Nodes (41): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), svelte, comprar(), pulso(), Moneda, Via, irA(), MARCAS (+33 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (46): ancho, ARG_FUEGO, ARG_HIELO, arrastro, bifurca, caja, centro, COLORES (+38 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.06
Nodes (42): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Rendimiento y batería (+34 more)

### Community 14 - "clips.ts"
Cohesion: 0.09
Nodes (30): RITMO_MAX, BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS (+22 more)

### Community 15 - "PaseItch.svelte"
Cohesion: 0.10
Nodes (26): importar(), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv() (+18 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.07
Nodes (34): lleno(), abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel() (+26 more)

### Community 18 - "guias_capa3.test.ts"
Cohesion: 0.12
Nodes (9): en, es, MecTxt, N, NodoTxt, MECANICAS, avanzada, FUENTES (+1 more)

### Community 19 - "play"
Cohesion: 0.13
Nodes (9): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog() (+1 more)

### Community 20 - "Relicario.svelte"
Cohesion: 0.08
Nodes (28): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+20 more)

### Community 21 - "package.json"
Cohesion: 0.06
Nodes (37): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1, typescript@^7.0.2 (+29 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.07
Nodes (30): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+22 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (29): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), Cantidad, COMPRAS_AUTO, EN_ORDEN, GrupoAuto, GRUPOS_AUTO (+21 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.07
Nodes (36): ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar(), circulo() (+28 more)

### Community 25 - "shop.ts"
Cohesion: 0.08
Nodes (49): Cómo quedó (fase 6, beta), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva(), expCascada, expCaudal (+41 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (50): costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), deshielo(), escarchaEterna(), esquirlasAlRomper(), esquirlasPorSegundo() (+42 more)

### Community 28 - "pila.worker.ts"
Cohesion: 0.07
Nodes (25): adentro, bin, fotos, granos, pila, radio, TAMANOS, Grilla (+17 more)

### Community 30 - "Logros.svelte"
Cohesion: 0.06
Nodes (38): brillo, { lista, ver }, paletaBase(), activa, avisar, conNumero(), Cosmetico, CURSOR_CAPA (+30 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (25): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+17 more)

### Community 32 - "App.svelte"
Cohesion: 0.08
Nodes (23): accion(), alInf, alta, arrastre, comp, conFundir, def, entrando (+15 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (30): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+22 more)

### Community 34 - "math"
Cohesion: 0.11
Nodes (12): caso(), cortar(), Fin, P_s0(), chequear(), colapsos_hasta(), costo(), k_minimo() (+4 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.12
Nodes (18): lienzo(), e, ELEMENTOS, foto, fuertes, grupo(), LLAMA, nh (+10 more)

### Community 37 - "autoDisponible"
Cohesion: 0.11
Nodes (20): Automatización (de todo el juego), Panel, Qué se desbloquea, autoActivo(), autoDisponible(), encenderTodo(), Automat, AUTOS (+12 more)

### Community 38 - "Progreso"
Cohesion: 0.09
Nodes (22): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Puerta de la beta (fase 1B), Receta: agregar una capa (Capa N) (+14 more)

### Community 39 - "INDICE.md"
Cohesion: 0.11
Nodes (12): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, Antes de empezar: migración de partidas, Pulido · Defectos con giro, Pulido · Limpieza (+4 more)

### Community 40 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 41 - "tick.ts"
Cohesion: 0.16
Nodes (22): Las liberaciones (se abren en momentos distintos), comprimir(), puedeComprimir(), ultimaCompresion(), umbralDe(), umbralLog10(), Config1, Curva (+14 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.07
Nodes (35): bajar(), cajaAlto, cajaAncho, comp, dedos, distancia(), Efecto, efecto() (+27 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "compresion.md"
Cohesion: 0.15
Nodes (8): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales, Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

### Community 45 - "nivelRed"
Cohesion: 0.52
Nodes (7): bajoHielo(), oculto(), vistas, abierto(), escarchaAbierta(), nivelRed(), requisitoRed()

### Community 46 - "ayudaCapas.ts"
Cohesion: 0.13
Nodes (16): POR_MEMORIA, DEFECTOS_11, ESTRATOS, AUTOS_BETA, CapaAyuda, d(), e(), Entrada (+8 more)

### Community 47 - "Colapso.svelte"
Cohesion: 0.10
Nodes (22): A, EJ, foto, g(), gana, H, largo(), MARCAS (+14 more)

### Community 48 - "motorPagina.ts"
Cohesion: 0.08
Nodes (48): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Pulido · Calor de la pila, dos temperaturas y Temple, En el juego (2026-12-01), Estado (2026-12-23) (+40 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (18): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic() (+10 more)

### Community 50 - "estadoInicial"
Cohesion: 0.09
Nodes (31): MutId, PiezaOptica, Capa, CAPAS, Clave, NUCLEO, Clave, conservadas() (+23 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.08
Nodes (28): caudal(), brilloEscarcha(), tipAporte(), entrada(), ACENTO, actual, avalanchas, caja (+20 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.09
Nodes (24): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+16 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.test.ts"
Cohesion: 0.10
Nodes (31): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor (+23 more)

### Community 55 - "core/index.ts"
Cohesion: 0.07
Nodes (49): Progreso fuera de línea (las dos capas), break_infinity.js, vitest, enInfinito(), INFINITO, produccion(), CFG2, DEFECTOS (+41 more)

### Community 56 - "guardado.test.ts"
Cohesion: 0.14
Nodes (17): Almacen, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, hashCodigo(), normalizarCodigo(), HASHES_BETA, CLAVE (+9 more)

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 58 - "relicario_engarces.test.ts"
Cohesion: 0.17
Nodes (13): migrarRelicario(), MODOS, TIPOS, Pieza, leerRelicario(), ent(), foto(), leer() (+5 more)

### Community 59 - "hitos_fundicion.test.ts"
Cohesion: 0.12
Nodes (22): Hecho (2026-11-30, rama `julian/hitos-fundicion`), arranqueHitos(), cristalesHito(), Hito, HITOS, HITOS_HECHOS, LISTA_HITOS, proximoHito() (+14 more)

### Community 60 - "banda"
Cohesion: 0.24
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 61 - "Tabla.svelte"
Cohesion: 0.26
Nodes (11): RGB, crear(), dibujarEspectro(), Linea, MAX, xDeOnda(), COMUN, PANTALLA (+3 more)

### Community 62 - "historial.ts"
Cohesion: 0.18
Nodes (7): POR_DECADA, AV, { avalanchas }, casillas, recta, xMax, yMax

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "Ayuda.svelte"
Cohesion: 0.16
Nodes (18): Guías, a, anillo, caja, cerrar(), clave, rotulo, t (+10 more)

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.26
Nodes (13): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+5 more)

### Community 66 - "Conexiones.svelte"
Cohesion: 0.19
Nodes (11): Destino, dice, Enlace, lados, lugar(), nombre(), { pantalla }, tip() (+3 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "recompensas.test.ts"
Cohesion: 0.13
Nodes (31): Cómo quedó la Ignición (fase 10, solo en la beta), precioLog10(), abrirEstrato(), abrirLlenos(), costoAbrir(), costoAbrirLog10(), costoMejora(), costoMejoraLog10() (+23 more)

### Community 70 - "guardar"
Cohesion: 0.19
Nodes (14): entrarBeta(), leerAntesDeBeta(), volverDeBeta(), cargar(), guardar(), reemplazarConRespaldo(), restaurarRespaldo(), borrarPartida() (+6 more)

### Community 71 - "infinito.ts"
Cohesion: 0.10
Nodes (35): Cómo quedó (fase 1A, para todos, sin la marca de beta), Config2, Defecto, conReintento(), defectosCompletos(), MejoraEstrato, blando(), cerrarInfinito() (+27 more)

### Community 72 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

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
Cohesion: 0.16
Nodes (28): Inventario, Cómo quedó (fase 7, beta), acomodar(), ambar(), casilleros(), conFoto(), conRel(), desequipar() (+20 more)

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

### Community 89 - "seleccion.test.ts"
Cohesion: 0.29
Nodes (4): gota(), mezcla(), SALTO_MS, Seleccion

### Community 90 - "mantener.test.ts"
Cohesion: 0.21
Nodes (10): 2026-11-30, compraGrande(), NIVEL_MAX_RED, DOBLE_MS, espera(), PASO_MIN_MS, PAUSA_MS, RETARDO_NODO_MS (+2 more)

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

### Community 95 - "pilaVisual.ts"
Cohesion: 0.18
Nodes (12): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, ALTURA_DE_COLOR, brillo() (+4 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "Arena"
Cohesion: 0.16
Nodes (5): Arena, sin_color(), costo(), efectivo(), extra()

### Community 98 - "CFG1"
Cohesion: 0.12
Nodes (13): CFG1, ItemId, NODOS, logrosConPremio(), revisarLogros(), nuevosLogros(), Partida, conLogros() (+5 more)

### Community 99 - "Lamina.svelte"
Cohesion: 0.29
Nodes (6): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 101 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "src/main.ts"
Cohesion: 0.16
Nodes (10): @fontsource/space-grotesk@^5.3.0, @fontsource/space-grotesk, escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar() (+2 more)

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "Opciones.svelte"
Cohesion: 0.06
Nodes (33): colorLluvia, capaDe(), desbloqueados(), elegido(), logroDe(), activa, actual, aImportar (+25 more)

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.40
Nodes (5): DIAG, GEO, [L, W, M, SEED], medir(), xr()

### Community 110 - "deserializar"
Cohesion: 0.13
Nodes (19): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), Antes del 2026-11-30, redConFuego(), completar() (+11 more)

### Community 111 - "formato"
Cohesion: 0.11
Nodes (21): hayTermo, prox, s, T, termo, th, BANDA, binario() (+13 more)

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "Jugador"
Cohesion: 0.15
Nodes (6): Jugador, Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 115 - "capa3/fuego.ts"
Cohesion: 0.12
Nodes (32): Cómo quedó el Motor (fase 4, beta), ABRE, calor(), desenrollar(), elegirReparto(), etapaMotor(), extraSector(), fraccionAngulo() (+24 more)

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
Nodes (33): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco(), abrir(), ACORDES (+25 more)

### Community 120 - "marcos.ts"
Cohesion: 0.18
Nodes (10): dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), Toma, conMarco(), css() (+2 more)

### Community 121 - "Vigia"
Cohesion: 0.18
Nodes (6): capicua(), monocromo(), num(), transicion(), Vigia, volviste()

### Community 122 - "escalado.test.ts"
Cohesion: 0.16
Nodes (15): Cómo quedó el Escalado (fase 9, solo en la beta), comprarEsquirla(), costoEsquirla(), costoEsquirlaNivel(), frenoCristales(), hayComprasEsquirlas(), inerciaEterna(), multBrasas() (+7 more)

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

### Community 127 - "ref_node_fs"
Cohesion: 0.12
Nodes (15): abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'] (+7 more)

### Community 128 - "limpieza.test.ts"
Cohesion: 0.13
Nodes (19): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`) (+11 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 130 - "serializar"
Cohesion: 0.16
Nodes (8): serializar(), recargar(), enTope(), fundida(), ida(), D14, D58, i0

### Community 131 - "color.ts"
Cohesion: 0.25
Nodes (13): gris(), aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro() (+5 more)

### Community 132 - "historial.ts"
Cohesion: 0.26
Nodes (12): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+4 more)

### Community 133 - "estrella.ts"
Cohesion: 0.16
Nodes (14): nucleo, pintar, BRILLO, CALOR, crearEstrella(), Foto, lineal(), luz() (+6 more)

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
Cohesion: 0.12
Nodes (17): abierta(), automatica(), cerrada, claveAuto(), enTienda, filas, items, Modo (+9 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.70
Nodes (3): COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "conexiones.ts"
Cohesion: 0.11
Nodes (30): En el código (fase 5, solo en la beta), Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), Fase 9 (beta), La Red de fuego, costoHorno(), costoHornoLog10() (+22 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (4): Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 143 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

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
Cohesion: 0.10
Nodes (35): Cómo quedó (fase 3, solo en la beta), Pulido · Las Brasas, de nuevo, Cómo quedó (fase 3, beta), MEJORAS_ESCARCHA, Bifurcacion, brasasAlFundir(), comprarFuego(), comprarRefrigerante() (+27 more)

### Community 149 - "anillo3.test.ts"
Cohesion: 0.36
Nodes (9): pulirSel(), costoPulido(), costoPulidoLog10(), equipadas(), pieza(), puedePulir(), pulir(), A3 (+1 more)

### Community 150 - "Sí"
Cohesion: 0.11
Nodes (17): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+9 more)

### Community 152 - "El Vacío y π"
Cohesion: 0.40
Nodes (4): Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior), Que no se pueda romper (adentro no se reinicia nada)

### Community 153 - "capa1/interfaz.md"
Cohesion: 0.11
Nodes (14): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual, Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos (+6 more)

### Community 156 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 157 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (3): Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 159 - "PestanasCapa.svelte"
Cohesion: 0.20
Nodes (9): capasAyuda(), GRANOS, { id }, capasVisibles(), flechas(), PestanaCapa, { pestanas, activa, elegir }, pestanasDeCapas() (+1 more)

### Community 160 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.29
Nodes (7): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Revelado progresivo (`revelado` en config), Tienda

### Community 161 - "abiertos"
Cohesion: 0.42
Nodes (9): abiertos(), actual(), agarrar(), arrastrar(), fraccion(), guardar(), pasoPct(), ponerPct() (+1 more)

### Community 162 - "mantener"
Cohesion: 0.36
Nodes (5): mantener(), cortar(), down(), move(), paso()

### Community 163 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 164 - "relicario.test.ts"
Cohesion: 0.32
Nodes (5): engarzarSel(), equipar(), espacios(), Regla, lleno

### Community 165 - "Capa 2 · Estratos"
Cohesion: 0.40
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 166 - "Capa 2 · Red"
Cohesion: 0.40
Nodes (5): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

### Community 168 - "exportar"
Cohesion: 0.53
Nodes (6): exportar(), aManual(), copiarPartida(), partidaActual(), alExportar(), alReportar()

### Community 169 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 170 - "logros.md"
Cohesion: 0.50
Nodes (3): Logros que son progresión (todas las capas), Reglas, Tipos de recompensa

### Community 171 - "compra"
Cohesion: 0.50
Nodes (4): tomar(), tomar(), tomar(), compra()

### Community 172 - "Pulido de la Capa 3 · Principios"
Cohesion: 0.67
Nodes (3): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar

### Community 173 - "punto"
Cohesion: 0.67
Nodes (3): agarrarLupa(), moverLupa(), punto()

### Community 177 - "ayudas.svelte.ts"
Cohesion: 0.15
Nodes (33): anillos(), densidad(), cuadro(), efectoCompra(), tipCompra(), tipAporte(), vale(), cuanto() (+25 more)

### Community 178 - "arquitectura.md"
Cohesion: 0.18
Nodes (6): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Arquitectura

### Community 181 - "geometrias_centro_capa4.mjs"
Cohesion: 0.50
Nodes (3): DIAG, GEO, [L, G, V]

### Community 182 - "CFG3"
Cohesion: 0.12
Nodes (7): CFG3, Config3, ignicion(), frenos(), i0, MARCA, via()

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `optica.test.ts`, `guardado.ts`, `desglose.ts`, `formulas.ts`, `secretos.test.ts`, `PaseItch.svelte`, `guias_capa3.test.ts`, `package.json`, `Automatizacion.svelte`, `shop.ts`, `pila.worker.ts`, `estratosLienzo.ts`, `App.svelte`, `autoDisponible`, `ayudaCapas.ts`, `motorPagina.ts`, `estadoInicial`, `bifurcaciones.test.ts`, `guardado.test.ts`, `relicario_engarces.test.ts`, `hitos_fundicion.test.ts`, `PopComunidad.svelte`, `recompensas.test.ts`, `guardar`, `motorFuego.ts`, `ref_node_child_process`, `seleccion.test.ts`, `mantener.test.ts`, `pilaVisual.ts`, `CFG1`, `capa3/fuego.ts`, `rafaga.test.ts`, `sonido.ts`, `marcos.ts`, `escalado.test.ts`, `ref_node_fs`, `limpieza.test.ts`, `serializar`, `color.ts`, `historial.ts`, `estrella.ts`, `motor_requisito.test.ts`, `conexiones.ts`, `balance_capa3.test.ts`, `anillo3.test.ts`, `relicario.test.ts`, `CFG3`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `optica.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1006006006006006 - nodes in this community are weakly interconnected._
- **Why does `break_infinity.js` connect `core/index.ts` to `optica.test.ts`, `guardado.ts`, `formulas.ts`, `secretos.test.ts`, `Defectos.svelte`, `strings/index.ts`, `clips.ts`, `PaseItch.svelte`, `Estratos.svelte`, `package.json`, `Automatizacion.svelte`, `shop.ts`, `Escarcha.svelte`, `Logros.svelte`, `Estadisticas.svelte`, `autoDisponible`, `tick.ts`, `motorPagina.ts`, `estadoInicial`, `ComoFunciona.svelte`, `bifurcaciones.test.ts`, `hitos_fundicion.test.ts`, `recompensas.test.ts`, `infinito.ts`, `mantener.test.ts`, `CFG1`, `Opciones.svelte`, `deserializar`, `formato`, `capa3/fuego.ts`, `escalado.test.ts`, `serializar`, `historial.ts`, `Tienda.svelte`, `conexiones.ts`, `anillo3.test.ts`, `relicario.test.ts`, `ayudas.svelte.ts`, `CFG3`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `guardado.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09243697478991597 - nodes in this community are weakly interconnected._
- **Why does `svelte` connect `strings/index.ts` to `Motor.svelte`, `Instalar.svelte`, `Estratos.svelte`, `Relicario.svelte`, `package.json`, `Automatizacion.svelte`, `App.svelte`, `Tabla.svelte`, `Pila.svelte`, `core/index.ts`, `hitos_fundicion.test.ts`, `Tabla.svelte`, `PopComunidad.svelte`, `guardar`, `MiniPila.svelte`, `src/main.ts`, `Opciones.svelte`, `serializar`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._