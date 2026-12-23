# Graph Report - Avalancha  (2026-12-23)

## Corpus Check
- 385 files · ~403,121 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 3733 nodes · 10722 edges · 173 communities (161 shown, 12 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 383 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a86b3bbf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- optica.test.ts
- beta.test.ts
- ajustes.svelte.ts
- desglose.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- formulas.ts
- snapshots.mjs
- guardado.ts
- juego.svelte.ts
- App.svelte
- Red.svelte
- Instalar.svelte
- clips.ts
- produccion_capa4.py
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
- pila.worker.ts
- PaseItch.svelte
- Logros.svelte
- estratosLienzo.ts
- CFG3
- Estadisticas.svelte
- ref_estratos.py
- Fuego
- Tabla.svelte
- escarcha_reliquias.test.ts
- Progreso
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- Lienzo
- liberaciones.test.ts
- Pila.svelte
- json
- compresion.md
- red.ts
- Capa 1 · Interfaz de la Arena
- Colapso.svelte
- motorPagina.ts
- sim_capa2.py
- hitos_fundicion.test.ts
- ComoFunciona.svelte
- RelicarioResumen.svelte
- probe.py
- bifurcaciones.test.ts
- tick
- core/index.ts
- capturas-capa2.mjs
- Defectos.svelte
- capa3/fuego.ts
- Beta.svelte
- Temperatura, Motor de Brasas y reparto del calor
- EstratosLienzo
- capturas-itch.mjs
- capa1/interfaz.md
- PopComunidad.svelte
- pilaVisual.ts
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- recompensas.test.ts
- autoDisponible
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
- tope.ts
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- banda
- medir-capa3.mjs
- Arena
- src/main.ts
- Lamina.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- seleccion.test.ts
- capturas-visual.mjs
- cursores.mjs
- Opciones.svelte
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
- relicario.test.ts
- Vigia
- infinito.ts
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
- pila.md
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- resumen.ts
- motor_requisito.test.ts
- tieneFuego
- Ritmo, balance e implementación
- Supernova, estética y puente a la Capa 5
- capa2/config.ts
- Capa 2 · Estratos
- comprobar.sh
- ayuda
- Colaborar en Avalancha
- jugar2
- anillo3.test.ts
- Sí
- cristal.ts
- El Vacío y π
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- INDICE.md
- TIPOS
- README.md
- miniPila
- Pulido · El mapa: cómo se entrelaza todo
- Escalado e Ignición
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- caraReliquia
- Pulido · Bifurcaciones fuego o hielo
- punto
- Pulido de la Capa 3 · Principios
- Tienda.svelte
- arquitectura.md
- geometrias_centro_capa4.mjs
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
- `Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md)` --references--> `esBeta()`  [INFERRED]
  docs/INDICE.md → src/guardado/guardado.ts
- `La estrella (`render/estrella.ts`, WebGL2)` --references--> `cuerpoNegro()`  [INFERRED]
  docs/capa4/arte.md → src/capas/capa4/render/color.ts
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts

## Import Cycles
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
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

## Communities (173 total, 12 thin omitted)

### Community 0 - "optica.test.ts"
Cohesion: 0.11
Nodes (27): En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), Pulido · La Óptica (le da salida al Vidrio), opticaCargas(), costoTexto(), calor(), magma(), milesK(), SECTORES (+19 more)

### Community 1 - "beta.test.ts"
Cohesion: 0.12
Nodes (22): Puerta de la beta (fase 1B), campoInvalido(), Almacen, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo(), leerAntesDeBeta() (+14 more)

### Community 2 - "ajustes.svelte.ts"
Cohesion: 0.11
Nodes (22): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), finCapa2(), comprar(), pulso() (+14 more)

### Community 3 - "desglose.ts"
Cohesion: 0.11
Nodes (44): cascadaC(), cascadaEf(), multAnillos(), multCascada(), multColor(), mutEf(), valor(), CARGAS (+36 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.04
Nodes (49): a, ab, ABRE, APERTURA, arrastrando, avisos, brasasOrbita, caja (+41 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (43): ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar(), comprar_esquirlas() (+35 more)

### Community 7 - "formulas.ts"
Cohesion: 0.11
Nodes (44): En el juego (fase 8, 2026-11-26, solo en la beta), energiaPorGrano(), abierto(), baseAnillo(), cargaActual(), cargas1(), cargasCompletas(), cascadaCExtra() (+36 more)

### Community 8 - "snapshots.mjs"
Cohesion: 0.13
Nodes (12): adentro, bin, fotos, granos, pila, radio, TAMANOS, CENTRO (+4 more)

### Community 9 - "guardado.ts"
Cohesion: 0.09
Nodes (32): Versiones y migraciones (refactor-escalable), Antes del 2026-11-30, brasasEsquirlaFuego(), redConFuego(), tVieja(), logrosConPremio(), CODIGO_BETA, completar() (+24 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.05
Nodes (60): Guías, Capa 2 (Fuego, en beta), ignicion(), MarcaBeta, historialVacio(), instantanea(), avisoActivo(), uiMs() (+52 more)

### Community 11 - "App.svelte"
Cohesion: 0.05
Nodes (29): svelte, lechoInfinito(), almacenLocal, alInf, alta, arrastre, comp, conFundir (+21 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (55): aDibujo(), ancho, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca, caja (+47 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.08
Nodes (32): enApp(), enIframe, esMovil(), EventoInstalar, instalar, leer(), marcarOfrecida(), pedirInstalacion() (+24 more)

### Community 14 - "clips.ts"
Cohesion: 0.09
Nodes (30): PALETAS, BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS (+22 more)

### Community 15 - "produccion_capa4.py"
Cohesion: 0.11
Nodes (13): bonus_planetas(), chequear_suelta(), chequeos(), en_resonancia(), energia_vacio_log10(), gravedad(), kepler_periodo(), pozo_activo() (+5 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.07
Nodes (37): lleno(), abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel() (+29 more)

### Community 18 - "ayudaCapas.ts"
Cohesion: 0.08
Nodes (23): POR_MEMORIA, MUTACIONES, COMPRAS_ESQUIRLAS, MEJORAS_HORNO, NODOS_FUEGO, puedeFundir(), AUTOS_BETA, en (+15 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (17): correr(), chequear(), colapsos_hasta(), costo(), k_minimo(), addlog(), l10(), play() (+9 more)

### Community 20 - "Relicario.svelte"
Cohesion: 0.08
Nodes (30): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+22 more)

### Community 21 - "package.json"
Cohesion: 0.05
Nodes (39): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+31 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.06
Nodes (36): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+28 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.05
Nodes (42): Progreso fuera de línea (las dos capas), Config1, Curva, MutId, Ausencia, fueraDeLinea(), fueraDeLineaPasos(), topeHoras() (+34 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.09
Nodes (30): ALTO, ANCHO, anillos(), azar(), cache, circulo(), cola, dibujar() (+22 more)

### Community 25 - "formulas.ts"
Cohesion: 0.12
Nodes (46): Cómo quedó (fase 6, beta), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva(), Exp, expCascada (+38 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (49): DEFECTOS_11, brilloEscarcha(), costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), escarchaActiva(), escarchaEterna() (+41 more)

### Community 28 - "pila.worker.ts"
Cohesion: 0.18
Nodes (10): Grilla, GRILLA_INICIAL, GrillaId, grillaPorId(), GRILLAS, cargar(), fotos, libres (+2 more)

### Community 29 - "PaseItch.svelte"
Cohesion: 0.09
Nodes (28): importar(), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv() (+20 more)

### Community 30 - "Logros.svelte"
Cohesion: 0.04
Nodes (57): Logros, ANILLO3, brillo, { lista, ver }, ESCENAS, paletaBase(), EFECTOS, FONDOS (+49 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (25): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+17 more)

### Community 32 - "CFG3"
Cohesion: 0.05
Nodes (35): Cómo quedó (fase 3, solo en la beta), entrarDefecto(), CFG3, Config3, brasasAlFundir(), etapaMotor(), fundir(), Partida (+27 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (31): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+23 more)

### Community 34 - "ref_estratos.py"
Cohesion: 0.38
Nodes (4): caso(), cortar(), Fin, P_s0()

### Community 36 - "Tabla.svelte"
Cohesion: 0.18
Nodes (15): LLAMA, RGB, crear(), dibujarEspectro(), Linea, LINEAS, MAX, VISIBLE (+7 more)

### Community 37 - "escarcha_reliquias.test.ts"
Cohesion: 0.22
Nodes (6): caliente(), conFuego(), desde(), i0, MARCA, Ref

### Community 38 - "Progreso"
Cohesion: 0.08
Nodes (24): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Cuándo y cómo, Guardado (+16 more)

### Community 39 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.40
Nodes (5): Deshielo, nodo de fuego nuevo, Dónde se ven, Hecho (2026-11-30, rama `julian/hitos-fundicion`), La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 41 - "liberaciones.test.ts"
Cohesion: 0.40
Nodes (4): caliente(), con(), i0, MARCA

### Community 42 - "Pila.svelte"
Cohesion: 0.07
Nodes (34): bajar(), cajaAlto, cajaAncho, comp, cuadro(), dedos, distancia(), Efecto (+26 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "compresion.md"
Cohesion: 0.09
Nodes (19): Capa 1 · Compresión e Infinito, Compresión, Infinito, Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), Abandono y reintento, Capa 2 · Defectos (+11 more)

### Community 45 - "red.ts"
Cohesion: 0.17
Nodes (21): Automatización (de todo el juego), Panel, Qué se desbloquea, defectosCompletos(), bajoHielo(), oculto(), vistas, abierto() (+13 more)

### Community 46 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.25
Nodes (8): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Revelado progresivo (`revelado` en config), Tienda, e()

### Community 47 - "Colapso.svelte"
Cohesion: 0.10
Nodes (20): A, EJ, foto, g(), gana, H, largo(), MARCAS (+12 more)

### Community 48 - "motorPagina.ts"
Cohesion: 0.12
Nodes (39): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Pulido · Calor de la pila, dos temperaturas y Temple, En el juego (2026-12-01), enfriandoEf() (+31 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (20): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), l10(), _load() (+12 more)

### Community 50 - "hitos_fundicion.test.ts"
Cohesion: 0.12
Nodes (22): NIVEL_MAX_RED, arranqueHitos(), cristalesHito(), Hito, HITOS, HITOS_HECHOS, LISTA_HITOS, proximoHito() (+14 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.07
Nodes (33): umbralDe(), esquirlasAlRomper(), bono(), multiplica(), CapaAyuda, d(), entrada(), lista() (+25 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.09
Nodes (23): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+15 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.test.ts"
Cohesion: 0.15
Nodes (26): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Fase 11 (auditoría), esquirlasPorSegundo(), tipEsquirlas(), lado(), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES (+18 more)

### Community 55 - "tick"
Cohesion: 0.10
Nodes (49): Las liberaciones (se abren en momentos distintos), autoActivo(), comprimir(), puedeComprimir(), ultimaCompresion(), umbralLog10(), congelada(), enInfinito() (+41 more)

### Community 56 - "core/index.ts"
Cohesion: 0.09
Nodes (23): break_infinity.js, vitest, CFG1, INFINITO, produccion(), CFG2, NODOS, serializar() (+15 more)

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 58 - "Defectos.svelte"
Cohesion: 0.10
Nodes (35): cargaHecha(), cargasAbiertas(), falta(), puedeEntrar(), volverCon(), cfgRq(), COLOR, conCargas (+27 more)

### Community 59 - "capa3/fuego.ts"
Cohesion: 0.14
Nodes (22): ABRE, avanzarVuelta(), comprarEsquirla(), comprarRefrigerante(), costoEsquirla(), costoEsquirlaNivel(), costoRefrigerante(), costoRefrigeranteLog10() (+14 more)

### Community 60 - "Beta.svelte"
Cohesion: 0.11
Nodes (16): DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, BETA_ABIERTA, abierta, alCuerpo() (+8 more)

### Community 61 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.33
Nodes (6): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 62 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "capa1/interfaz.md"
Cohesion: 0.12
Nodes (13): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación, Logros que son progresión (todas las capas), Reglas, Tipos de recompensa (+5 more)

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.22
Nodes (15): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+7 more)

### Community 66 - "pilaVisual.ts"
Cohesion: 0.15
Nodes (13): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, Toma, ALTURA_DE_COLOR (+5 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "recompensas.test.ts"
Cohesion: 0.15
Nodes (31): Cómo quedó la Ignición (fase 10, solo en la beta), precioLog10(), abrirEstrato(), abrirLlenos(), costoAbrir(), costoAbrirLog10(), costoMejora(), costoMejoraLog10() (+23 more)

### Community 70 - "autoDisponible"
Cohesion: 0.15
Nodes (11): autoDisponible(), encenderTodo(), Automat, AUTOS_BETA, MARCA, vuelta(), conAuto(), conRed() (+3 more)

### Community 71 - "Tabla.svelte"
Cohesion: 0.15
Nodes (14): lienzo(), e, ELEMENTOS, foto, fuertes, grupo(), nh, NOMBRES (+6 more)

### Community 72 - "strings/index.ts"
Cohesion: 0.06
Nodes (30): UMBRALES_TEMPLE, MARCAS, max, s, teq, lista, hayTermo, prox (+22 more)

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
Nodes (30): Inventario, Cómo quedó (fase 7, beta), disolverSel(), tomar(), acomodar(), ambar(), casilleros(), conRel() (+22 more)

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
Cohesion: 0.09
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

### Community 89 - "tope.ts"
Cohesion: 0.27
Nodes (11): Cómo quedó (fase 1A, para todos, sin la marca de beta), ESTRATOS, costoRed(), cristalesDe(), conEst(), Est, gastado(), Linea (+3 more)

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

### Community 95 - "banda"
Cohesion: 0.24
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "Arena"
Cohesion: 0.19
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 98 - "src/main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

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

### Community 103 - "seleccion.test.ts"
Cohesion: 0.29
Nodes (4): gota(), mezcla(), SALTO_MS, Seleccion

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "Opciones.svelte"
Cohesion: 0.06
Nodes (39): exportar(), NOTACIONES, aManual(), copiarPartida(), entrarALaBeta(), partidaActual(), reemplazarPartida(), volverDeLaBeta() (+31 more)

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.40
Nodes (5): DIAG, GEO, [L, W, M, SEED], medir(), xr()

### Community 110 - "estadoInicial"
Cohesion: 0.09
Nodes (26): Capa, CAPAS, Clave, NUCLEO, Clave, conservadas(), permanentes(), Prestigio (+18 more)

### Community 111 - "formato"
Cohesion: 0.09
Nodes (30): Moneda, Via, corre(), cuanto(), monedas, mueve, ritmo(), s (+22 more)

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
Cohesion: 0.22
Nodes (18): Cómo quedó el Motor (fase 4, beta), abiertos(), desenrollar(), elegirReparto(), moverBorde(), partes(), ponerBorde(), ponerParte() (+10 more)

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
Cohesion: 0.14
Nodes (31): crearAtenuador(), crearLimite(), crearRefresco(), tomar(), abrir(), ACORDES, aplicarVolumen(), arenita() (+23 more)

### Community 120 - "relicario.test.ts"
Cohesion: 0.22
Nodes (5): conFoto(), Regla, con(), lleno, regla()

### Community 121 - "Vigia"
Cohesion: 0.19
Nodes (9): capicua(), contadoresVacios(), monocromo(), num(), transicion(), Vigia, volviste(), con() (+1 more)

### Community 122 - "infinito.ts"
Cohesion: 0.14
Nodes (25): Cómo quedó el Escalado (fase 9, solo en la beta), conReintento(), blando(), cerrarInfinito(), cristalesAlInfinito(), cristalesPorSegundo(), enElOptimo(), hitoCristales() (+17 more)

### Community 123 - "fraccionAngulo"
Cohesion: 0.40
Nodes (4): fraccionAngulo(), fraccion(), masCerca(), soltarLupa()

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
Nodes (20): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`) (+12 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 130 - "Jugador"
Cohesion: 0.13
Nodes (7): Jugador, partida_real(), Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 131 - "color.ts"
Cohesion: 0.28
Nodes (13): gris(), aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro() (+5 more)

### Community 132 - "Pila"
Cohesion: 0.43
Nodes (3): Pila, pilaDe(), calcular()

### Community 133 - "estrella.ts"
Cohesion: 0.14
Nodes (16): pintar, nucleo, pintar, BRILLO, CALOR, crearEstrella(), Foto, lineal() (+8 more)

### Community 134 - "pila.md"
Cohesion: 0.29
Nodes (4): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.40
Nodes (4): El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "resumen.ts"
Cohesion: 0.10
Nodes (26): colorLluvia, dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), desdeFoto(), RADIO_MIN (+18 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.33
Nodes (6): requisitoSector(), Sector, fichaSector(), COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "tieneFuego"
Cohesion: 0.19
Nodes (18): En el código (fase 5, solo en la beta), Implementado (fase 8, 2026-12-01), Pulido · Defectos con giro, Fase 9 (beta), cicloCargas(), tipRefrigerante(), ecoTempleX(), flujoFuego() (+10 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (4): Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "Supernova, estética y puente a la Capa 5"
Cohesion: 0.33
Nodes (4): Estética del vacío, La Supernova (fin de la capa), Puente a la Capa 5, Supernova, estética y puente a la Capa 5

### Community 143 - "capa2/config.ts"
Cohesion: 0.50
Nodes (3): Config2, Defecto, Nodo

### Community 144 - "Capa 2 · Estratos"
Cohesion: 0.40
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 148 - "jugar2"
Cohesion: 0.14
Nodes (21): Cómo quedó el aspecto (fase 4, beta), Cómo quedó (fase 3, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego, comprarFuego(), ponerReparto(), precioFuego() (+13 more)

### Community 149 - "anillo3.test.ts"
Cohesion: 0.19
Nodes (15): pulirSel(), huecos, costoPulido(), costoPulidoLog10(), equipadas(), pieza(), puedePulir(), pulir() (+7 more)

### Community 150 - "Sí"
Cohesion: 0.15
Nodes (13): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+5 more)

### Community 152 - "El Vacío y π"
Cohesion: 0.40
Nodes (4): Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior), Que no se pueda romper (adentro no se reinicia nada)

### Community 156 - "INDICE.md"
Cohesion: 0.10
Nodes (15): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Antes de empezar: migración de partidas (+7 more)

### Community 157 - "TIPOS"
Cohesion: 0.25
Nodes (9): migrarRelicario(), MODOS, TIPOS, Pieza, leerRelicario(), ent(), foto(), leer() (+1 more)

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

### Community 166 - "punto"
Cohesion: 0.67
Nodes (3): agarrarLupa(), moverLupa(), punto()

### Community 172 - "Pulido de la Capa 3 · Principios"
Cohesion: 0.67
Nodes (3): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar

### Community 177 - "Tienda.svelte"
Cohesion: 0.08
Nodes (44): anillos(), caudal(), densidad(), abierta(), automatica(), cerrada, claveAuto(), enTienda (+36 more)

### Community 178 - "arquitectura.md"
Cohesion: 0.12
Nodes (12): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas (+4 more)

### Community 181 - "geometrias_centro_capa4.mjs"
Cohesion: 0.50
Nodes (3): DIAG, GEO, [L, G, V]

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `optica.test.ts`, `beta.test.ts`, `desglose.ts`, `formulas.ts`, `snapshots.mjs`, `guardado.ts`, `App.svelte`, `ayudaCapas.ts`, `package.json`, `Automatizacion.svelte`, `pila.worker.ts`, `PaseItch.svelte`, `Logros.svelte`, `estratosLienzo.ts`, `CFG3`, `escarcha_reliquias.test.ts`, `liberaciones.test.ts`, `hitos_fundicion.test.ts`, `tick`, `Beta.svelte`, `PopComunidad.svelte`, `pilaVisual.ts`, `autoDisponible`, `motorFuego.ts`, `ref_node_child_process`, `mantener.test.ts`, `seleccion.test.ts`, `estadoInicial`, `rafaga.test.ts`, `sonido.ts`, `relicario.test.ts`, `Vigia`, `infinito.ts`, `ref_node_fs`, `limpieza.test.ts`, `color.ts`, `estrella.ts`, `resumen.ts`, `motor_requisito.test.ts`, `anillo3.test.ts`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `optica.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10984848484848485 - nodes in this community are weakly interconnected._
- **Why does `formato()` connect `formato` to `optica.test.ts`, `Motor.svelte`, `guardado.ts`, `juego.svelte.ts`, `App.svelte`, `Red.svelte`, `Estratos.svelte`, `Relicario.svelte`, `Capas.svelte`, `Automatizacion.svelte`, `Escarcha.svelte`, `PaseItch.svelte`, `Logros.svelte`, `Estadisticas.svelte`, `Pila.svelte`, `motorPagina.ts`, `ComoFunciona.svelte`, `bifurcaciones.test.ts`, `tick`, `core/index.ts`, `Defectos.svelte`, `Opciones.svelte`, `infinito.ts`, `resumen.ts`, `motor_requisito.test.ts`, `Tienda.svelte`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `beta.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12222222222222222 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó (fase 6, beta)` connect `formulas.ts` to `optica.test.ts`, `desglose.ts`, `Fuego`, `bifurcaciones.test.ts`, `Arena`, `INDICE.md`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._