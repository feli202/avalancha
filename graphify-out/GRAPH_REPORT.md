# Graph Report - Avalancha  (2026-12-23)

## Corpus Check
- 378 files · ~399,198 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 3677 nodes · 10624 edges · 174 communities (161 shown, 13 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 383 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd143af0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Defectos.svelte
- guardado.ts
- Beta.svelte
- core/index.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- capa2/defectos.ts
- Opciones.svelte
- hitos_fundicion.test.ts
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
- formulas.ts
- Prompts 2 a 11
- Escarcha.svelte
- pila.worker.ts
- Lienzo
- estratos.ts
- estratosLienzo.ts
- App.svelte
- Estadisticas.svelte
- Fuego
- ComoFunciona.svelte
- escalado.test.ts
- Progreso
- INDICE.md
- escarcha_reliquias.test.ts
- formato
- Pila.svelte
- json
- compresion.md
- red.ts
- ayudaCapas.ts
- Colapso.svelte
- capa3/fuego.ts
- Arena
- optica.test.ts
- desglose.ts
- RelicarioResumen.svelte
- probe.py
- bifurcaciones.ts
- balance_capa3.test.ts
- guardado.test.ts
- capturas-capa2.mjs
- limpieza.test.ts
- Ayuda.svelte
- serializar
- Tabla.svelte
- historial.ts
- capturas-itch.mjs
- capturas-2.0.mjs
- PopComunidad.svelte
- Temple.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- Tienda.svelte
- sim_capa2.py
- bot.ts
- medir-estratos.mjs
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
- infinito
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- disolver
- medir-capa3.mjs
- EstratosLienzo
- estadoInicial
- Lamina.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- automatizacion.test.ts
- capturas-visual.mjs
- cursores.mjs
- Opciones.svelte
- capturas-ios-app.mjs
- partida50.mjs
- recompensas.test.ts
- anillo3.test.ts
- Histograma.svelte
- apretarNodo
- arco
- Jugador
- motor.test.ts
- Capa 2 · Bucle, producción y balance
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- Avalancha — instrucciones para Claude Code
- pila.worker.ts
- arquitectura.md
- fraccionAngulo
- textos-2.0.py
- banda
- Endgame: cuatro mecánicas nuevas
- ref_node_fs
- elegir
- Índice de la documentación
- Temperatura, Motor de Brasas y reparto del calor
- color.ts
- Debug.svelte
- estrella.ts
- Escalado e Ignición
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- seleccion.test.ts
- motor_requisito.test.ts
- La Red de fuego
- Ritmo, balance e implementación
- Pulido · Bifurcaciones fuego o hielo
- abiertos
- ritmo_balance.md
- comprobar.sh
- limite.ts
- Colaborar en Avalancha
- CFG3
- Pulido · Calor de la pila, dos temperaturas y Temple
- Sí
- cristal.ts
- El Vacío y π
- ref_estratos.py
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- README.md
- celdasLlena
- Capa 1 · Interfaz de la Arena
- miniPila
- Pulido · El mapa: cómo se entrelaza todo
- Pulido · Ritmo nuevo (10–12 h activas)
- Capa 1 · La pila (física y pila visual)
- Capa 2 · Estratos
- Capa 2 · Red
- Estilo: visual, sonido, accesibilidad y textos
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- logros.md
- caraReliquia
- abrir
- El Horno y el Vidrio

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
- `Reglas` --references--> `esBeta()`  [INFERRED]
  CLAUDE.md → src/guardado/guardado.ts
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Puñado` --references--> `punado()`  [INFERRED]
  docs/capa1/economia.md → src/core/tick.ts
- `La estrella (`render/estrella.ts`, WebGL2)` --references--> `cuerpoNegro()`  [INFERRED]
  docs/capa4/arte.md → src/capas/capa4/render/color.ts

## Import Cycles
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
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

## Communities (174 total, 13 thin omitted)

### Community 0 - "Defectos.svelte"
Cohesion: 0.10
Nodes (36): cargaHecha(), CARGAS, cargasAbiertas(), falta(), puedeEntrar(), volverCon(), cfgRq(), COLOR (+28 more)

### Community 1 - "guardado.ts"
Cohesion: 0.11
Nodes (26): esBifurcacion(), brasasEsquirlaFuego(), tVieja(), logrosConPremio(), CODIGO_BETA, contadores(), deserializar(), leerMarca() (+18 more)

### Community 2 - "Beta.svelte"
Cohesion: 0.29
Nodes (8): finCapa2(), ajustes, activas(), enviar(), eventosNuevos(), franja(), mirar(), sinRastreo()

### Community 3 - "core/index.ts"
Cohesion: 0.06
Nodes (36): break_infinity.js, vitest, CFG1, INFINITO, ESTRATOS, NODOS, State, Mecanica (+28 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (54): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+46 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (43): ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar(), comprar_esquirlas() (+35 more)

### Community 7 - "capa2/defectos.ts"
Cohesion: 0.11
Nodes (42): En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargas1(), cargasCompletas(), cascadaCExtra(), cascadaX() (+34 more)

### Community 8 - "Opciones.svelte"
Cohesion: 0.05
Nodes (57): ANILLO3, brillo, { lista, ver }, ESCENAS, paletaBase(), GRANOS, { id }, activa (+49 more)

### Community 9 - "hitos_fundicion.test.ts"
Cohesion: 0.29
Nodes (5): NIVEL_MAX_RED, con(), i0, MARCA, real()

### Community 10 - "juego.svelte.ts"
Cohesion: 0.07
Nodes (42): ultimaCompresion(), MarcaBeta, instantanea(), avisoActivo(), uiMs(), abandonarDefectoYa(), arrancar(), cuadro() (+34 more)

### Community 11 - "strings/index.ts"
Cohesion: 0.04
Nodes (56): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), HITOS_HECHOS, Moneda, Via (+48 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (54): aDibujo(), ancho, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca, caja (+46 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.07
Nodes (35): PWA (`public/manifest.webmanifest`), enApp(), enIframe, esMovil(), EventoInstalar, instalar, leer(), marcarOfrecida() (+27 more)

### Community 14 - "clips.ts"
Cohesion: 0.16
Nodes (20): BRILLO, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer(), correr() (+12 more)

### Community 15 - "PaseItch.svelte"
Cohesion: 0.10
Nodes (26): importar(), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv() (+18 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.07
Nodes (32): abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel(), conPieza() (+24 more)

### Community 17 - "PilaVisual"
Cohesion: 0.08
Nodes (3): Respuesta, PilaVisual, C

### Community 18 - "guias_capa3.test.ts"
Cohesion: 0.13
Nodes (8): en, es, MecTxt, N, NodoTxt, avanzada, FUENTES, i0

### Community 19 - "play"
Cohesion: 0.14
Nodes (8): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog()

### Community 20 - "Relicario.svelte"
Cohesion: 0.08
Nodes (30): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+22 more)

### Community 21 - "package.json"
Cohesion: 0.07
Nodes (29): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+21 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.05
Nodes (44): Cómo quedó (fase 3, solo en la beta), La Fundición, alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar (+36 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (32): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), MODOS, Hito, Automat, Cantidad, COMPRAS_AUTO (+24 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.09
Nodes (30): ALTO, ANCHO, anillos(), azar(), cache, circulo(), cola, dibujar() (+22 more)

### Community 25 - "formulas.ts"
Cohesion: 0.11
Nodes (42): Capa 2 (Fuego, en beta), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva(), expCascada, expCaudal (+34 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (44): costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), escarchaActiva(), escarchaEterna(), esquirlasPorSegundo(), factoresCrecimiento() (+36 more)

### Community 28 - "pila.worker.ts"
Cohesion: 0.11
Nodes (15): adentro, bin, fotos, granos, pila, radio, TAMANOS, CENTRO (+7 more)

### Community 30 - "estratos.ts"
Cohesion: 0.20
Nodes (20): Cómo quedó la Ignición (fase 10, solo en la beta), deshielo(), abrirLlenos(), crecerEstratos(), CURVA, empuje(), escaladoPermeabilidad(), factorCaudal() (+12 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (25): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+17 more)

### Community 32 - "App.svelte"
Cohesion: 0.08
Nodes (23): svelte, accion(), alInf, alta, arrastre, comp, conFundir, def (+15 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (30): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+22 more)

### Community 36 - "ComoFunciona.svelte"
Cohesion: 0.09
Nodes (23): CapaAyuda, entrada(), ACENTO, actual, avalanchas, caja, capa, costoAnillo() (+15 more)

### Community 37 - "escalado.test.ts"
Cohesion: 0.13
Nodes (30): Cómo quedó el Escalado (fase 9, solo en la beta), infinitoRoto(), blando(), cerrarInfinito(), cristalesAlInfinito(), cristalesPorSegundo(), enElOptimo(), hitoCristales() (+22 more)

### Community 38 - "Progreso"
Cohesion: 0.17
Nodes (11): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Progreso (+3 more)

### Community 39 - "INDICE.md"
Cohesion: 0.11
Nodes (12): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Escarcha eterna (Frío con fuego), Fase 11 (auditoría), Antes de empezar: migración de partidas, Pulido · Defectos con giro, Pulido · Limpieza, Pulido · El Motor: la página de la capa (+4 more)

### Community 40 - "escarcha_reliquias.test.ts"
Cohesion: 0.12
Nodes (13): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar, Receta: agregar una capa (Capa N), Problemas conocidos, redConFuego(), esBeta(), caliente() (+5 more)

### Community 41 - "formato"
Cohesion: 0.09
Nodes (48): Las liberaciones (se abren en momentos distintos), Cómo quedó (fase 3, beta), umbralLog10(), densidad(), brilloEscarcha(), efectoCompra(), efectoEn(), n2() (+40 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.05
Nodes (53): bajar(), cajaAlto, cajaAncho, colorLluvia, comp, dedos, dibujarMarco(), distancia() (+45 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (17): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+9 more)

### Community 44 - "compresion.md"
Cohesion: 0.13
Nodes (8): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales, Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

### Community 45 - "red.ts"
Cohesion: 0.17
Nodes (23): Automatización (de todo el juego), Panel, Qué se desbloquea, 2026-11-30, bajoHielo(), oculto(), vistas, abierto() (+15 more)

### Community 46 - "ayudaCapas.ts"
Cohesion: 0.13
Nodes (20): POR_MEMORIA, MUTACIONES, DEFECTOS_11, COMPRAS_ESQUIRLAS, MEJORAS_HORNO, NODOS_FUEGO, puedeFundir(), SECTORES (+12 more)

### Community 47 - "Colapso.svelte"
Cohesion: 0.10
Nodes (22): A, EJ, foto, g(), gana, H, largo(), MARCAS (+14 more)

### Community 48 - "capa3/fuego.ts"
Cohesion: 0.07
Nodes (75): En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), Estado (2026-12-23), cicloCargas(), enfriandoEf() (+67 more)

### Community 49 - "Arena"
Cohesion: 0.17
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 50 - "optica.test.ts"
Cohesion: 0.11
Nodes (29): Implementado (fase 8, 2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), precioLog10(), opticaCargas(), estadoPieza(), calor(), magma(), milesK() (+21 more)

### Community 51 - "desglose.ts"
Cohesion: 0.14
Nodes (38): Cómo quedó (fase 6, beta), anillos(), cascadaC(), cascadaEf(), caudal(), Exp, GRANOS_MAX, limiteCascada() (+30 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.08
Nodes (30): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+22 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.ts"
Cohesion: 0.13
Nodes (26): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Fase 9 (beta), lado(), Bifurcacion, BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada() (+18 more)

### Community 55 - "balance_capa3.test.ts"
Cohesion: 0.08
Nodes (60): Progreso fuera de línea (las dos capas), autoActivo(), comprimir(), puedeComprimir(), congelada(), enInfinito(), produccion(), ItemId (+52 more)

### Community 56 - "guardado.test.ts"
Cohesion: 0.08
Nodes (37): Puerta de la beta (fase 1B), campoInvalido(), Almacen, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo() (+29 more)

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 58 - "limpieza.test.ts"
Cohesion: 0.17
Nodes (13): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), migrarRelicario(), completar(), leerDefectos() (+5 more)

### Community 59 - "Ayuda.svelte"
Cohesion: 0.11
Nodes (24): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Guías, Momentos, Navegación, a, anillo (+16 more)

### Community 60 - "serializar"
Cohesion: 0.08
Nodes (18): MutId, Partida, serializar(), Historial, Contadores, recargar(), enTope(), fundida() (+10 more)

### Community 61 - "Tabla.svelte"
Cohesion: 0.10
Nodes (29): lienzo(), e, ELEMENTOS, foto, fuertes, grupo(), LLAMA, nh (+21 more)

### Community 62 - "historial.ts"
Cohesion: 0.26
Nodes (12): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+4 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.24
Nodes (14): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+6 more)

### Community 66 - "Temple.svelte"
Cohesion: 0.06
Nodes (26): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+18 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "Tienda.svelte"
Cohesion: 0.09
Nodes (23): automatica(), cerrada, claveAuto(), enTienda, filas, items, Modo, modo (+15 more)

### Community 70 - "sim_capa2.py"
Cohesion: 0.08
Nodes (19): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), l10(), pick_relic() (+11 more)

### Community 71 - "bot.ts"
Cohesion: 0.18
Nodes (21): Cómo quedó (fase 1A, para todos, sin la marca de beta), abrirEstrato(), costoAbrir(), costoAbrirLog10(), costoMejora(), costoMejoraLog10(), MejoraEstrato, mejorarEstrato() (+13 more)

### Community 72 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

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
Cohesion: 0.13
Nodes (14): nucleo, bien, foto, GEOMETRIAS, H, pintar, R, { T, salir } (+6 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 78 - "relicario.ts"
Cohesion: 0.21
Nodes (20): Cómo quedó (fase 7, beta), ambar(), casilleros(), elegirSola(), encenderFuego(), fusionAutomatica(), inventarioLleno(), mejorNivel() (+12 more)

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
Cohesion: 0.18
Nodes (7): abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS, clips(), commit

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

### Community 89 - "infinito"
Cohesion: 0.33
Nodes (8): infinito(), fnv(), huella(), nodo, ordenar(), PARTIDAS, prestigios(), resumen()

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

### Community 95 - "disolver"
Cohesion: 0.18
Nodes (12): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Inventario, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), disolverSel(), acomodar() (+4 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 98 - "estadoInicial"
Cohesion: 0.08
Nodes (27): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, LISTA_HITOS, Capa, CAPAS (+19 more)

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

### Community 103 - "automatizacion.test.ts"
Cohesion: 0.12
Nodes (13): encenderTodo(), autocomprar(), toca(), dec(), plano(), AUTOS_BETA, MARCA, vuelta() (+5 more)

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "Opciones.svelte"
Cohesion: 0.05
Nodes (42): escucharInstalacion(), COLORES_DALTONISMO, EFECTOS, FONDOS, PALETAS, REDES, anotar(), errores (+34 more)

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "recompensas.test.ts"
Cohesion: 0.20
Nodes (15): autoDisponible(), umbralDe(), energiaPorGrano(), mantener(), esquirlasAlRomper(), costoHornoLog10(), precioFuego(), ritmoAuto() (+7 more)

### Community 110 - "anillo3.test.ts"
Cohesion: 0.29
Nodes (10): pulirSel(), costoPulido(), costoPulidoLog10(), pieza(), puedePulir(), pulir(), Pieza, A3 (+2 more)

### Community 111 - "Histograma.svelte"
Cohesion: 0.18
Nodes (7): POR_DECADA, AV, { avalanchas }, casillas, recta, xMax, yMax

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 115 - "motor.test.ts"
Cohesion: 0.18
Nodes (18): Cómo quedó el Motor (fase 4, beta), Antes del 2026-11-30, desenrollar(), elegirReparto(), etapaMotor(), fraccionAngulo(), moverBorde(), partes() (+10 more)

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
Nodes (25): comprar(), ACORDES, arenita(), avalancha(), azar(), campana(), Capa, CAPAS (+17 more)

### Community 120 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 121 - "pila.worker.ts"
Cohesion: 0.18
Nodes (10): Grilla, GRILLA_INICIAL, GrillaId, grillaPorId(), GRILLAS, cargar(), fotos, libres (+2 more)

### Community 122 - "arquitectura.md"
Cohesion: 0.20
Nodes (6): Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos

### Community 123 - "fraccionAngulo"
Cohesion: 0.40
Nodes (4): lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 124 - "textos-2.0.py"
Cohesion: 0.24
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 125 - "banda"
Cohesion: 0.24
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.33
Nodes (5): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio)

### Community 127 - "ref_node_fs"
Cohesion: 0.11
Nodes (16): errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], cdp(), edge, ev(), ICONOS, pend (+8 more)

### Community 128 - "elegir"
Cohesion: 0.18
Nodes (19): Fusión, Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), tomar(), devolverPulido(), elegir(), equiparMejores(), fusionables() (+11 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 130 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.20
Nodes (9): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor, requisitoSector() (+1 more)

### Community 131 - "color.ts"
Cohesion: 0.28
Nodes (13): gris(), aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro() (+5 more)

### Community 132 - "Debug.svelte"
Cohesion: 0.16
Nodes (10): IDS, finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos, saltar() (+2 more)

### Community 133 - "estrella.ts"
Cohesion: 0.18
Nodes (11): BRILLO, CALOR, Foto, lineal(), luz(), pilaPara(), Pose, tintas() (+3 more)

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

### Community 138 - "seleccion.test.ts"
Cohesion: 0.29
Nodes (4): gota(), mezcla(), SALTO_MS, Seleccion

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.70
Nodes (3): COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "La Red de fuego"
Cohesion: 0.50
Nodes (4): Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (4): Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 143 - "abiertos"
Cohesion: 0.50
Nodes (8): abiertos(), actual(), agarrar(), arrastrar(), guardar(), pasoPct(), ponerPct(), teclaBorde()

### Community 144 - "ritmo_balance.md"
Cohesion: 0.40
Nodes (5): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 148 - "CFG3"
Cohesion: 0.09
Nodes (25): Hecho (2026-11-30, rama `julian/hitos-fundicion`), Config1, Curva, CFG2, Config2, Defecto, reiniciarArena(), compresionesConservadas() (+17 more)

### Community 149 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.50
Nodes (4): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple

### Community 150 - "Sí"
Cohesion: 0.11
Nodes (17): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+9 more)

### Community 152 - "El Vacío y π"
Cohesion: 0.40
Nodes (4): Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior), Que no se pueda romper (adentro no se reinicia nada)

### Community 153 - "ref_estratos.py"
Cohesion: 0.38
Nodes (4): caso(), cortar(), Fin, P_s0()

### Community 156 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 157 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (3): Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 160 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.20
Nodes (10): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Logros, Revelado progresivo (`revelado` en config), Tienda (+2 more)

### Community 161 - "miniPila"
Cohesion: 0.38
Nodes (5): miniPila(), entrar(), paso(), quieta(), salir()

### Community 162 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.27
Nodes (5): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo, Constelación (antes, la Red), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 163 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 164 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.40
Nodes (4): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual

### Community 165 - "Capa 2 · Estratos"
Cohesion: 0.40
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 166 - "Capa 2 · Red"
Cohesion: 0.40
Nodes (5): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

### Community 168 - "Estilo: visual, sonido, accesibilidad y textos"
Cohesion: 0.40
Nodes (5): Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 169 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 170 - "logros.md"
Cohesion: 0.50
Nodes (3): Logros que son progresión (todas las capas), Reglas, Tipos de recompensa

### Community 172 - "abrir"
Cohesion: 0.67
Nodes (3): abrir(), aplicarVolumen(), granos()

## Knowledge Gaps
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `guardado.ts`, `capa2/defectos.ts`, `Opciones.svelte`, `hitos_fundicion.test.ts`, `PaseItch.svelte`, `guias_capa3.test.ts`, `package.json`, `Automatizacion.svelte`, `formulas.ts`, `pila.worker.ts`, `estratosLienzo.ts`, `App.svelte`, `escalado.test.ts`, `escarcha_reliquias.test.ts`, `Pila.svelte`, `ayudaCapas.ts`, `capa3/fuego.ts`, `optica.test.ts`, `desglose.ts`, `RelicarioResumen.svelte`, `bifurcaciones.ts`, `balance_capa3.test.ts`, `guardado.test.ts`, `serializar`, `historial.ts`, `PopComunidad.svelte`, `motorFuego.ts`, `ref_node_child_process`, `infinito`, `mantener.test.ts`, `estadoInicial`, `automatizacion.test.ts`, `recompensas.test.ts`, `anillo3.test.ts`, `motor.test.ts`, `rafaga.test.ts`, `pila.worker.ts`, `ref_node_fs`, `elegir`, `color.ts`, `estrella.ts`, `seleccion.test.ts`, `motor_requisito.test.ts`, `limite.ts`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Defectos.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `escalado.test.ts` to `sim_capa3.py`, `Escarcha.svelte`, `estratos.ts`, `formato`, `capa3/fuego.ts`, `Escalado e Ignición`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `guardado.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11261261261261261 - nodes in this community are weakly interconnected._
- **Why does `soft_cristales()` connect `sim_capa3.py` to `escalado.test.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._