# Graph Report - Avalancha  (2026-12-23)

## Corpus Check
- 384 files · ~402,585 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 3730 nodes · 10711 edges · 168 communities (154 shown, 14 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 383 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6fc73423`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- optica.test.ts
- beta.test.ts
- ajustes
- desglose.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- formulas.ts
- snapshots.mjs
- guardado.ts
- juego.svelte.ts
- Paneles.svelte
- Red.svelte
- Instalar.svelte
- clips.ts
- produccion_capa4.py
- Estratos.svelte
- PilaVisual
- guias_capa3.test.ts
- play
- Relicario.svelte
- package.json
- App.svelte
- Automatizacion.svelte
- miniPilas.ts
- shop.ts
- Prompts 2 a 11
- Escarcha.svelte
- pila.worker.ts
- PaseItch.svelte
- Logros.svelte
- estratosLienzo.ts
- vitest
- Estadisticas.svelte
- ref_estratos.py
- Fuego
- Tabla.svelte
- escarcha_reliquias.test.ts
- Progreso
- hitos_autocompradores.md
- Lienzo
- liberaciones.test.ts
- Pila.svelte
- json
- compresion.md
- nivelRed
- ayudaCapas.ts
- Colapso.svelte
- capa3/fuego.ts
- sim_capa2.py
- core/index.ts
- ComoFunciona.svelte
- RelicarioResumen.svelte
- probe.py
- bifurcaciones.test.ts
- tick
- Avalancha — instrucciones para Claude Code
- capturas-capa2.mjs
- completar
- HitosFundicion.svelte
- TraerPartida.svelte
- Temperatura, Motor de Brasas y reparto del calor
- historial.ts
- capturas-itch.mjs
- Ayuda.svelte
- PopComunidad.svelte
- Conexiones.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- recompensas.test.ts
- capturas-2.0.mjs
- Capa 2 · Defectos
- Temple.svelte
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
- tope.test.ts
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Estilo: visual, sonido, accesibilidad y textos
- medir-capa3.mjs
- Arena
- MotorTemple.svelte
- Lamina.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- Pulido · Calor de la pila, dos temperaturas y Temple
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
- pulido/ritmo.md
- capa3/fuego.ts
- Capa 2 · Bucle, producción y balance
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- mantener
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
- limite.ts
- estrella.ts
- precioArenaLog10
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- Tienda.svelte
- motor_requisito.test.ts
- formatoMult
- Ritmo, balance e implementación
- mover1
- .recibir
- comprobar.sh
- ayuda
- Colaborar en Avalancha
- balance_capa3.test.ts
- anillo3.test.ts
- Sí
- cristal.ts
- El Vacío y π
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- INDICE.md
- leerRelicario
- README.md
- logros.md
- Pulido · El mapa: cómo se entrelaza todo
- PiezaOptica.svelte
- Pulido de la Capa 3 · Principios
- ayudas.svelte.ts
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
- `Reglas` --references--> `esBeta()`  [INFERRED]
  CLAUDE.md → src/guardado/guardado.ts
- `Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md)` --references--> `esBeta()`  [INFERRED]
  docs/INDICE.md → src/guardado/guardado.ts
- `La estrella (`render/estrella.ts`, WebGL2)` --references--> `cuerpoNegro()`  [INFERRED]
  docs/capa4/arte.md → src/capas/capa4/render/color.ts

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

## Communities (168 total, 14 thin omitted)

### Community 0 - "optica.test.ts"
Cohesion: 0.09
Nodes (26): En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), opticaCargas(), costoMejoraEscarchaLog10(), conPieza(), costoTexto(), estadoPieza(), valorPieza(), calorProduccionLog10() (+18 more)

### Community 1 - "beta.test.ts"
Cohesion: 0.10
Nodes (29): Puerta de la beta (fase 1B), Receta: agregar una capa (Capa N), Almacen, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo() (+21 more)

### Community 2 - "ajustes"
Cohesion: 0.18
Nodes (13): finCapa2(), DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, { onclick }, activas() (+5 more)

### Community 3 - "desglose.ts"
Cohesion: 0.18
Nodes (30): anillos(), cascadaC(), multAnillos(), multCascada(), multColor(), mutEf(), valor(), aporteEscarcha() (+22 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (52): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+44 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (45): l10(), ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar() (+37 more)

### Community 7 - "formulas.ts"
Cohesion: 0.06
Nodes (75): En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargaHecha(), CARGAS, cargas1(), cargasAbiertas() (+67 more)

### Community 8 - "snapshots.mjs"
Cohesion: 0.11
Nodes (15): adentro, bin, fotos, granos, pila, radio, TAMANOS, CENTRO (+7 more)

### Community 9 - "guardado.ts"
Cohesion: 0.10
Nodes (28): Antes del 2026-11-30, limitarTermostato(), redConFuego(), logrosConPremio(), CODIGO_BETA, contadores(), COPIA_CADA_MS, COPIAS (+20 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.07
Nodes (48): Reglas vigentes, entrar(), MarcaBeta, historialVacio(), instantanea(), avisoActivo(), uiMs(), abandonarDefectoYa() (+40 more)

### Community 11 - "Paneles.svelte"
Cohesion: 0.12
Nodes (12): caraReliquia(), pintar(), ANILLO_8, { tipo, halo = '', centro = '' }, hayEleccion(), abierto, afuera(), cerrar() (+4 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (46): ancho, ARG_FUEGO, ARG_HIELO, arrastro, bifurca, caja, centro, COLORES (+38 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.09
Nodes (29): exportar(), enIframe, EventoInstalar, instalar, leer(), marcarOfrecida(), pedirInstalacion(), Plataforma (+21 more)

### Community 14 - "clips.ts"
Cohesion: 0.06
Nodes (41): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, ALTURA_DE_COLOR, COLOR_CSS (+33 more)

### Community 15 - "produccion_capa4.py"
Cohesion: 0.11
Nodes (13): bonus_planetas(), chequear_suelta(), chequeos(), en_resonancia(), energia_vacio_log10(), gravedad(), kepler_periodo(), pozo_activo() (+5 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.09
Nodes (27): empuje(), abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel() (+19 more)

### Community 17 - "PilaVisual"
Cohesion: 0.08
Nodes (4): Dibujo, Toma, PilaVisual, C

### Community 18 - "guias_capa3.test.ts"
Cohesion: 0.12
Nodes (9): en, es, MecTxt, N, NodoTxt, MECANICAS, avanzada, FUENTES (+1 more)

### Community 19 - "play"
Cohesion: 0.09
Nodes (16): chequear(), colapsos_hasta(), costo(), k_minimo(), addlog(), l10(), play(), precio() (+8 more)

### Community 20 - "Relicario.svelte"
Cohesion: 0.07
Nodes (35): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+27 more)

### Community 21 - "package.json"
Cohesion: 0.07
Nodes (29): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+21 more)

### Community 22 - "App.svelte"
Cohesion: 0.04
Nodes (77): sacarFoto(), pulso(), frenos(), alCuerpo(), { arena = false }, confirmar(), descargar(), fundir() (+69 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.07
Nodes (26): Infinito automático (Memoria nv4), Cantidad, COMPRAS_AUTO, Regla, EN_ORDEN, GrupoAuto, GRUPOS_AUTO, gruposVisibles() (+18 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.06
Nodes (40): circulo(), Ctx, marco(), ALTO, ANCHO, anillos(), azar(), cache (+32 more)

### Community 25 - "shop.ts"
Cohesion: 0.22
Nodes (21): expCascada, expCaudal, limiteCascada(), limiteMutacion(), masAllaDelInfinito(), oferta(), aplicar(), colorDe() (+13 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (38): brilloEscarcha(), crecimientoEscarcha(), factoresCrecimiento(), faltaRuptura(), producto(), puntoRuptura(), alcance, CELDAS (+30 more)

### Community 28 - "pila.worker.ts"
Cohesion: 0.18
Nodes (10): Grilla, GRILLA_INICIAL, GrillaId, grillaPorId(), GRILLAS, cargar(), fotos, libres (+2 more)

### Community 29 - "PaseItch.svelte"
Cohesion: 0.10
Nodes (26): importar(), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv() (+18 more)

### Community 30 - "Logros.svelte"
Cohesion: 0.04
Nodes (66): ANILLO3, NIVEL_MAX_RED, brillo, { lista, ver }, ESCENAS, paletaBase(), COLORES_DALTONISMO, EFECTOS (+58 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.05
Nodes (38): ALTO, ANCHO, armarMuro(), Banda, banda(), BANDAS, capacidad(), Embudo (+30 more)

### Community 32 - "vitest"
Cohesion: 0.09
Nodes (16): svelte, vitest, Partida, serializar(), Historial, Contadores, CAPAS, MARCA (+8 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.07
Nodes (29): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+21 more)

### Community 34 - "ref_estratos.py"
Cohesion: 0.38
Nodes (4): caso(), cortar(), Fin, P_s0()

### Community 36 - "Tabla.svelte"
Cohesion: 0.10
Nodes (29): lienzo(), e, ELEMENTOS, foto, fuertes, grupo(), LLAMA, nh (+21 more)

### Community 37 - "escarcha_reliquias.test.ts"
Cohesion: 0.20
Nodes (7): MEJORAS_ESCARCHA, caliente(), conFuego(), desde(), i0, MARCA, Ref

### Community 38 - "Progreso"
Cohesion: 0.14
Nodes (12): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos (+4 more)

### Community 39 - "hitos_autocompradores.md"
Cohesion: 0.08
Nodes (20): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3), Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio (+12 more)

### Community 41 - "liberaciones.test.ts"
Cohesion: 0.15
Nodes (15): Capa 2 (Fuego, en beta), extraLiberado(), fundir(), nivelLiberado(), caliente(), con(), i0, MARCA (+7 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.06
Nodes (43): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), bajar(), cajaAlto, cajaAncho, colorLluvia, comp, cuadro(), dedos (+35 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "compresion.md"
Cohesion: 0.10
Nodes (15): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Balance (2026-11-25), Capa 2 · Escarcha, Pantalla, Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio) (+7 more)

### Community 45 - "nivelRed"
Cohesion: 0.47
Nodes (6): bajoHielo(), oculto(), vistas, abierto(), escarchaAbierta(), requisitoRed()

### Community 46 - "ayudaCapas.ts"
Cohesion: 0.11
Nodes (23): Progreso fuera de línea (las dos capas), POR_MEMORIA, DEFECTOS, DEFECTOS_11, fueraDeLinea(), fueraDeLineaPasos(), topeHoras(), COMPRAS_ESQUIRLAS (+15 more)

### Community 47 - "Colapso.svelte"
Cohesion: 0.10
Nodes (22): A, EJ, foto, g(), gana, H, largo(), MARCAS (+14 more)

### Community 48 - "capa3/fuego.ts"
Cohesion: 0.06
Nodes (78): Cómo quedó (fase 3, solo en la beta), En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), Fase 9 (beta), Estado (2026-12-23) (+70 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (18): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic() (+10 more)

### Community 50 - "core/index.ts"
Cohesion: 0.09
Nodes (50): Cómo quedó (fase 6, beta), Hecho (2026-11-30, rama `julian/hitos-fundicion`), break_infinity.js, CFG1, Config1, Curva, MutId, precioLog10() (+42 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.09
Nodes (26): caudal(), entrada(), ACENTO, actual, avalanchas, caja, capa, capa2() (+18 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.13
Nodes (15): grado(), color(), COLORES, filas, grado(), guardadas, inventario, lava (+7 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.test.ts"
Cohesion: 0.14
Nodes (23): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada() (+15 more)

### Community 55 - "tick"
Cohesion: 0.06
Nodes (53): Automatización (de todo el juego), Panel, Qué se desbloquea, autoActivo(), autoDisponible(), encenderTodo(), congelada(), energiaPorGrano() (+45 more)

### Community 56 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 58 - "completar"
Cohesion: 0.40
Nodes (6): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), completar()

### Community 59 - "HitosFundicion.svelte"
Cohesion: 0.20
Nodes (9): HITOS_HECHOS, desde, f, ganados, lista, p, prox, s (+1 more)

### Community 60 - "TraerPartida.svelte"
Cohesion: 0.13
Nodes (14): PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), enApp(), esMovil(), pegada, abierta (+6 more)

### Community 61 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.29
Nodes (7): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 62 - "historial.ts"
Cohesion: 0.12
Nodes (15): contarAvalancha(), Corrida, limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num(), nums() (+7 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "Ayuda.svelte"
Cohesion: 0.12
Nodes (23): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Guías, Momentos, Navegación, a, anillo (+15 more)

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
Cohesion: 0.10
Nodes (45): umbralDe(), abrirEstrato(), abrirLlenos(), costoAbrir(), costoAbrirLog10(), costoMejora(), costoMejoraLog10(), crecerEstratos() (+37 more)

### Community 70 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 71 - "Capa 2 · Defectos"
Cohesion: 0.33
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 72 - "Temple.svelte"
Cohesion: 0.17
Nodes (9): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+1 more)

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
Cohesion: 0.13
Nodes (36): Inventario, Cómo quedó (fase 7, beta), disolverSel(), acomodar(), ambar(), casilleros(), conFoto(), conRel() (+28 more)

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
Cohesion: 0.06
Nodes (12): bonos(), Bonos, por(), Player, Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles (+4 more)

### Community 83 - "MiniPila.svelte"
Cohesion: 0.21
Nodes (14): activas, caidos, clic(), cola, derrumbar(), derrumbes, encolar(), h (+6 more)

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

### Community 89 - "tope.test.ts"
Cohesion: 0.22
Nodes (6): Cómo quedó (fase 1A, para todos, sin la marca de beta), gastado(), pasoTope(), toparCristales(), COPIA_TOPE, leerCopias()

### Community 90 - "mantener.test.ts"
Cohesion: 0.23
Nodes (9): 2026-11-30, compraGrande(), DOBLE_MS, espera(), PASO_MIN_MS, PAUSA_MS, RETARDO_NODO_MS, red() (+1 more)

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

### Community 95 - "Estilo: visual, sonido, accesibilidad y textos"
Cohesion: 0.40
Nodes (5): Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "Arena"
Cohesion: 0.16
Nodes (5): Arena, sin_color(), costo(), efectivo(), extra()

### Community 98 - "MotorTemple.svelte"
Cohesion: 0.20
Nodes (7): UMBRALES_TEMPLE, hayTermo, prox, s, T, termo, th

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

### Community 103 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.50
Nodes (4): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "Opciones.svelte"
Cohesion: 0.05
Nodes (37): escucharInstalacion(), anotar(), errores, escucharErrores(), capaDe(), logroDe(), activa, actual (+29 more)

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
Cohesion: 0.06
Nodes (42): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Capa, CAPAS, Clave (+34 more)

### Community 111 - "formato"
Cohesion: 0.12
Nodes (26): Moneda, Via, corre(), cuanto(), monedas, mueve, ritmo(), s (+18 more)

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "pulido/ritmo.md"
Cohesion: 0.11
Nodes (14): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Implementado (fase 8, 2026-12-01), Pulido · Defectos con giro, Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador (+6 more)

### Community 115 - "capa3/fuego.ts"
Cohesion: 0.14
Nodes (30): Cómo quedó el Motor (fase 4, beta), abiertos(), calor(), desenrollar(), elegirReparto(), etapaMotor(), extraSector(), moverBorde() (+22 more)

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
Nodes (29): comprar(), abrir(), ACORDES, aplicarVolumen(), arenita(), avalancha(), azar(), campana() (+21 more)

### Community 120 - "mantener"
Cohesion: 0.36
Nodes (5): mantener(), cortar(), down(), move(), paso()

### Community 121 - "Vigia"
Cohesion: 0.20
Nodes (5): capicua(), monocromo(), num(), transicion(), Vigia

### Community 122 - "infinito.ts"
Cohesion: 0.19
Nodes (21): Cómo quedó el Escalado (fase 9, solo en la beta), Cómo quedó la Ignición (fase 10, solo en la beta), infinitoRoto(), conReintento(), defectosCompletos(), blando(), cerrarInfinito(), cristalesAlInfinito() (+13 more)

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
Cohesion: 0.33
Nodes (5): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio)

### Community 127 - "ref_node_fs"
Cohesion: 0.11
Nodes (16): errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], cdp(), edge, ev(), ICONOS, pend (+8 more)

### Community 128 - "limpieza.test.ts"
Cohesion: 0.14
Nodes (16): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`) (+8 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 131 - "color.ts"
Cohesion: 0.28
Nodes (13): gris(), aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro() (+5 more)

### Community 132 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 133 - "estrella.ts"
Cohesion: 0.18
Nodes (11): BRILLO, CALOR, Foto, lineal(), luz(), pilaPara(), Pose, tintas() (+3 more)

### Community 134 - "precioArenaLog10"
Cohesion: 0.29
Nodes (8): costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva(), expColor(), expMutacion(), precioArenaLog10()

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
Cohesion: 0.11
Nodes (18): abierta(), automatica(), cerrada, claveAuto(), compra(), enTienda, filas, items (+10 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.27
Nodes (7): requisitoSector(), Sector, fichaSector(), COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector(), vuelta()

### Community 140 - "formatoMult"
Cohesion: 0.16
Nodes (18): efectoCompra(), tipCompra(), tipRefrigerante(), efecto(), efectoPieza(), tipAporte(), efecto(), aporteReliquias() (+10 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (4): Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 148 - "balance_capa3.test.ts"
Cohesion: 0.06
Nodes (64): Las liberaciones (se abren en momentos distintos), Cómo quedó (fase 3, beta), comprimir(), puedeComprimir(), ultimaCompresion(), umbralLog10(), MUTACIONES, comprarTodo() (+56 more)

### Community 149 - "anillo3.test.ts"
Cohesion: 0.14
Nodes (18): pulirSel(), huecos, costoPulido(), costoPulidoLog10(), equipadas(), migrarRelicario(), MODOS, pieza() (+10 more)

### Community 150 - "Sí"
Cohesion: 0.11
Nodes (17): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+9 more)

### Community 152 - "El Vacío y π"
Cohesion: 0.40
Nodes (4): Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior), Que no se pueda romper (adentro no se reinicia nada)

### Community 156 - "INDICE.md"
Cohesion: 0.10
Nodes (12): Antes de empezar: migración de partidas, Pulido · Limpieza, Pulido · El Motor: la página de la capa, Pulido · La Óptica (le da salida al Vidrio), Espacio-tiempo (mitad de la capa), Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen (+4 more)

### Community 157 - "leerRelicario"
Cohesion: 0.70
Nodes (5): leerRelicario(), ent(), foto(), leer(), vacia()

### Community 159 - "logros.md"
Cohesion: 0.50
Nodes (3): Logros que son progresión (todas las capas), Reglas, Tipos de recompensa

### Community 160 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 172 - "Pulido de la Capa 3 · Principios"
Cohesion: 0.67
Nodes (3): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar

### Community 177 - "ayudas.svelte.ts"
Cohesion: 0.18
Nodes (20): densidad(), vale(), ayudaComprimir(), ayudaDensidad(), ayudaItem(), ayudaProduccion(), cambio(), colorDe() (+12 more)

### Community 178 - "arquitectura.md"
Cohesion: 0.15
Nodes (9): Capa 1 · La pila (física y pila visual), Física real que sostiene la economía, Pila visual, Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está (+1 more)

### Community 181 - "geometrias_centro_capa4.mjs"
Cohesion: 0.50
Nodes (3): DIAG, GEO, [L, G, V]

## Knowledge Gaps
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `optica.test.ts`, `beta.test.ts`, `desglose.ts`, `formulas.ts`, `snapshots.mjs`, `guardado.ts`, `juego.svelte.ts`, `clips.ts`, `guias_capa3.test.ts`, `package.json`, `Automatizacion.svelte`, `miniPilas.ts`, `pila.worker.ts`, `PaseItch.svelte`, `Logros.svelte`, `estratosLienzo.ts`, `escarcha_reliquias.test.ts`, `liberaciones.test.ts`, `ayudaCapas.ts`, `capa3/fuego.ts`, `core/index.ts`, `bifurcaciones.test.ts`, `tick`, `PopComunidad.svelte`, `recompensas.test.ts`, `motorFuego.ts`, `relicario.ts`, `ref_node_child_process`, `tope.test.ts`, `mantener.test.ts`, `estadoInicial`, `formato`, `capa3/fuego.ts`, `rafaga.test.ts`, `ref_node_fs`, `limpieza.test.ts`, `color.ts`, `limite.ts`, `estrella.ts`, `motor_requisito.test.ts`, `balance_capa3.test.ts`, `anillo3.test.ts`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `optica.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08669354838709678 - nodes in this community are weakly interconnected._
- **Why does `formato()` connect `formato` to `optica.test.ts`, `desglose.ts`, `Motor.svelte`, `formulas.ts`, `guardado.ts`, `juego.svelte.ts`, `Paneles.svelte`, `Red.svelte`, `Estratos.svelte`, `Relicario.svelte`, `App.svelte`, `Automatizacion.svelte`, `Escarcha.svelte`, `PaseItch.svelte`, `Logros.svelte`, `Estadisticas.svelte`, `Pila.svelte`, `core/index.ts`, `ComoFunciona.svelte`, `tick`, `historial.ts`, `Opciones.svelte`, `infinito.ts`, `Tienda.svelte`, `motor_requisito.test.ts`, `formatoMult`, `ayudas.svelte.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `beta.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09634551495016612 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `infinito.ts` to `sim_capa3.py`, `hitos_autocompradores.md`, `capa3/fuego.ts`, `recompensas.test.ts`, `formato`, `balance_capa3.test.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._