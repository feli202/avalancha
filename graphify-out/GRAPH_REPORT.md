# Graph Report - Avalancha  (2026-12-21)

## Corpus Check
- 344 files · ~370,786 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .bin 1)

## Summary
- 3419 nodes · 9988 edges · 155 communities (143 shown, 12 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 363 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01622eb9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Defectos.svelte
- clips.ts
- pase.test.ts
- guardado.ts
- resumen.ts
- Motor.svelte
- sim_capa3.py
- capa2/defectos.ts
- Opciones.svelte
- core/index.ts
- juego.svelte.ts
- strings/index.ts
- Red.svelte
- Instalar.svelte
- sonido.ts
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
- snapshots.mjs
- CFG3
- balance_capa3.test.ts
- estratosLienzo.ts
- formulas.ts
- Estadisticas.svelte
- Fuego
- ComoFunciona.svelte
- formato
- CFG
- hitos_autocompradores.md
- ayudaCapas.ts
- Lienzo
- App.svelte
- json
- compresion.md
- red.ts
- state.ts
- conRel
- motorPagina.ts
- automatizacion.test.ts
- optica.test.ts
- desglose.ts
- RelicarioResumen.svelte
- probe.py
- bifurcaciones.ts
- tick
- pase.test.ts
- ref_node_path
- limpieza.test.ts
- Capa 2 · Interfaz de Cristalización
- escalado.test.ts
- Cómo quedó el Motor (fase 4, beta)
- historial.ts
- capturas-itch.mjs
- Beta.svelte
- PopComunidad.svelte
- Temple.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- lienzo.ts
- sim_capa2.py
- INDICE.md
- pila.worker.ts
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- relicario.ts
- compilerOptions
- elegir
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
- Arena
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- medir-estratos.mjs
- medir-capa3.mjs
- ayuda
- reinicios.ts
- automatCapas.ts
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- capturas-motor.mjs
- capturas-visual.mjs
- cursores.mjs
- main.ts
- capturas-ios-app.mjs
- partida50.mjs
- estratos.ts
- pulir
- Histograma.svelte
- apretarNodo
- arco
- Jugador
- escarcha_reliquias.test.ts
- Capa 2 · Bucle, producción y balance
- rafaga.test.ts
- Avalancha — novedades
- Pila
- ref_estratos.py
- Capa 1 · Interfaz de la Arena
- Avalancha — instrucciones para Claude Code
- fraccionAngulo
- textos-2.0.py
- iconos.mjs
- leerLog10
- botones_capa.test.ts
- Capa 2 · Relicario de Cristal
- Índice de la documentación
- Temperatura, Motor de Brasas y reparto del calor
- capa2/config.ts
- Capa 2 · Red
- Ritmo, balance e implementación
- Distribución: web, PWA, versión, comunidad
- Balance
- Arquitectura: mapa, deuda y objetivo
- Escalado e Ignición
- Pulido · Calor de la pila, dos temperaturas y Temple
- motorRequisito.ts
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- Pulido de la Capa 3 · Principios
- La Red de fuego
- defectos_cargas.md
- Pulido · Bifurcaciones fuego o hielo
- comprobar.sh
- caraReliquia
- Colaborar en Avalancha
- Pulido · El mapa: cómo se entrelaza todo
- Pulido · Ritmo nuevo (10–12 h activas)
- cristal.ts
- linea
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- README.md

## God Nodes (most connected - your core abstractions)
1. `estadoInicial()` - 105 edges
2. `State` - 100 edges
3. `tick()` - 85 edges
4. `deserializar()` - 80 edges
5. `vitest` - 77 edges
6. `jugar2()` - 70 edges
7. `break_infinity.js` - 70 edges
8. `formato()` - 68 edges
9. `txt` - 56 edges
10. `CFG1` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Cómo se abren` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/bifurcaciones.md → src/capas/capa3/fuego.ts
- `Reglas al implementar` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/principios.md → src/capas/capa3/fuego.ts
- `Reglas` --references--> `esBeta()`  [INFERRED]
  CLAUDE.md → src/guardado/guardado.ts

## Import Cycles
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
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

## Communities (155 total, 12 thin omitted)

### Community 0 - "Defectos.svelte"
Cohesion: 0.10
Nodes (32): volverCon(), cfgRq(), COLOR, conCargas, conGrupo2, entrar(), foco, nf (+24 more)

### Community 1 - "clips.ts"
Cohesion: 0.09
Nodes (29): BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer() (+21 more)

### Community 2 - "pase.test.ts"
Cohesion: 0.10
Nodes (26): Puerta de la beta (fase 1B), fueraDeLinea(), campoInvalido(), Almacen, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo() (+18 more)

### Community 3 - "guardado.ts"
Cohesion: 0.09
Nodes (31): 2. Deuda conocida (por gravedad), Receta: agregar una capa (Capa N), brasasEsquirlaFuego(), limitarTermostato(), tVieja(), CODIGO_BETA, contadores(), COPIA_TOPE (+23 more)

### Community 4 - "resumen.ts"
Cohesion: 0.13
Nodes (20): colorLluvia, dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), Toma, desdeFoto() (+12 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (52): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+44 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (43): ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar(), comprar_esquirlas() (+35 more)

### Community 7 - "capa2/defectos.ts"
Cohesion: 0.11
Nodes (47): En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargaHecha(), cargas1(), cargasAbiertas(), cargasCompletas() (+39 more)

### Community 8 - "Opciones.svelte"
Cohesion: 0.03
Nodes (85): ANILLO3, ESCENAS, paletaBase(), EFECTOS, FONDOS, PALETAS, REDES, AVISOS (+77 more)

### Community 9 - "core/index.ts"
Cohesion: 0.06
Nodes (42): break_infinity.js, vitest, CFG1, INFINITO, CFG2, infinito(), NODOS, tEquilibrio() (+34 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.05
Nodes (62): Guías, MarcaBeta, instantanea(), Aviso, avisoActivo(), uiMs(), a, anillo (+54 more)

### Community 11 - "strings/index.ts"
Cohesion: 0.04
Nodes (61): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), svelte, proximoUmbralTemple(), UMBRALES_TEMPLE, HITOS_HECHOS, desde, f, ganados (+53 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (54): aDibujo(), ancho, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca, caja (+46 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.05
Nodes (52): PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), exportar(), reemplazarConRespaldo(), enApp(), enIframe, esMovil(), EventoInstalar (+44 more)

### Community 14 - "sonido.ts"
Cohesion: 0.12
Nodes (35): Capa 1 · Compresión e Infinito, Compresión, Infinito, comprar(), crearAtenuador(), crearLimite(), crearRefresco(), tomar() (+27 more)

### Community 15 - "capa3/fuego.ts"
Cohesion: 0.11
Nodes (35): Cómo quedó el Escalado (fase 9, solo en la beta), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), Fase 9 (beta), glaciarX(), ABRE, avanzarVuelta(), calor(), calorProduccionLog10() (+27 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.07
Nodes (33): abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel(), conPieza() (+25 more)

### Community 17 - "PilaVisual"
Cohesion: 0.08
Nodes (3): Dibujo, Respuesta, PilaVisual

### Community 18 - "guias_capa3.test.ts"
Cohesion: 0.12
Nodes (10): en, es, MecTxt, N, NodoTxt, MECANICAS, avanzada, FUENTES (+2 more)

### Community 19 - "play"
Cohesion: 0.14
Nodes (8): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog()

### Community 20 - "Relicario.svelte"
Cohesion: 0.08
Nodes (30): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+22 more)

### Community 21 - "package.json"
Cohesion: 0.06
Nodes (37): dependencies, break_infinity.js@^2.2.0, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1, typescript@^7.0.2 (+29 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.07
Nodes (25): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+17 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.11
Nodes (12): MODOS, activa, CANTIDADES, COLOR, columnas, HITO_DE, pestanas, POR_MEMORIA (+4 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.08
Nodes (34): ALTO, ANCHO, anillos(), azar(), cache, circulo(), cola, dibujar() (+26 more)

### Community 25 - "Tienda.svelte"
Cohesion: 0.09
Nodes (39): abierta(), automatica(), cerrada, claveAuto(), compra(), enTienda, filas, items (+31 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (50): costoMejoraEscarcha(), crecerEscarcha(), crecimientoEscarcha(), deshielo(), escarchaActiva(), escarchaEterna(), esquirlasPorSegundo(), factoresCrecimiento() (+42 more)

### Community 28 - "snapshots.mjs"
Cohesion: 0.12
Nodes (13): adentro, bin, fotos, granos, pila, radio, TAMANOS, CENTRO (+5 more)

### Community 29 - "CFG3"
Cohesion: 0.06
Nodes (33): entrarDefecto(), NIVEL_MAX_RED, CFG3, fundir(), NODOS_FUEGO, cristalesHito(), Hito, HITOS (+25 more)

### Community 30 - "balance_capa3.test.ts"
Cohesion: 0.11
Nodes (31): Hecho (2026-11-30, rama `julian/hitos-fundicion`), Cómo quedó (fase 3, beta), Capa 2 (Fuego, en beta), comprarFuego(), comprarRefrigerante(), costoHornoLog10(), costoRefrigerante(), costoRefrigeranteLog10() (+23 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.05
Nodes (39): Vista: el embudo 2D, ALTO, ANCHO, armarMuro(), Banda, banda(), BANDAS, capacidad() (+31 more)

### Community 32 - "formulas.ts"
Cohesion: 0.17
Nodes (29): Cómo quedó (fase 6, beta), MutId, cascadaEf(), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva() (+21 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (28): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+20 more)

### Community 36 - "ComoFunciona.svelte"
Cohesion: 0.10
Nodes (22): ACENTO, actual, avalanchas, caja, capa, costoAnillo(), capaElegida, capas (+14 more)

### Community 37 - "formato"
Cohesion: 0.13
Nodes (36): Las liberaciones (se abren en momentos distintos), Cómo quedó la Temperatura (fase 3, beta), umbralLog10(), anillos(), densidad(), cuadro(), efectoCompra(), tipCompra() (+28 more)

### Community 38 - "CFG"
Cohesion: 0.09
Nodes (17): Antes, Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos, Progreso (+9 more)

### Community 39 - "hitos_autocompradores.md"
Cohesion: 0.12
Nodes (11): Escarcha eterna (Frío con fuego), Fase 11 (auditoría), Cómo quedó (fase 3, solo en la beta), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Pulido · Defectos con giro, Pulido · Limpieza (+3 more)

### Community 40 - "ayudaCapas.ts"
Cohesion: 0.11
Nodes (22): Iconos y paneles, POR_MEMORIA, CARGAS, DEFECTOS_11, MEJORAS_HORNO, CapaAyuda, capasAyuda(), d() (+14 more)

### Community 42 - "App.svelte"
Cohesion: 0.04
Nodes (62): bajar(), cajaAlto, cajaAncho, comp, dedos, distancia(), Efecto, efecto() (+54 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (17): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+9 more)

### Community 44 - "compresion.md"
Cohesion: 0.11
Nodes (14): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales, Balance (2026-11-25), Capa 2 · Escarcha, Pantalla (+6 more)

### Community 45 - "red.ts"
Cohesion: 0.15
Nodes (24): Automatización (de todo el juego), Panel, Qué se desbloquea, 2026-11-30, defectosCompletos(), bajoHielo(), oculto(), vistas (+16 more)

### Community 46 - "state.ts"
Cohesion: 0.20
Nodes (7): Config3, Automat, Cantidad, ceros(), CompraEsquirla, MejoraEscarcha, MejoraHorno

### Community 47 - "conRel"
Cohesion: 0.24
Nodes (11): Inventario, disolverSel(), acomodar(), conFoto(), conRel(), disolver(), esquirlasDisolver(), reliquiasDelInfinito() (+3 more)

### Community 48 - "motorPagina.ts"
Cohesion: 0.10
Nodes (54): En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), Estado (2026-12-02), cicloCargas(), enfriandoEf() (+46 more)

### Community 49 - "automatizacion.test.ts"
Cohesion: 0.07
Nodes (22): autoDisponible(), encenderTodo(), AUTOS, Regla, BETA_ABIERTA, serializar(), AUTOS_BETA, MARCA (+14 more)

### Community 50 - "optica.test.ts"
Cohesion: 0.14
Nodes (18): Implementado (fase 8, 2026-12-01), opticaCargas(), frenos(), algunaPieza(), apuntarEspejo(), comprarPieza(), costoOptica(), costoPieza() (+10 more)

### Community 51 - "desglose.ts"
Cohesion: 0.12
Nodes (43): cascadaC(), caudal(), multAnillos(), multCascada(), multColor(), mutEf(), valor(), aporteEscarcha() (+35 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.09
Nodes (25): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+17 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.ts"
Cohesion: 0.18
Nodes (22): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada() (+14 more)

### Community 55 - "tick"
Cohesion: 0.09
Nodes (56): autoActivo(), comprimir(), puedeComprimir(), ultimaCompresion(), Config1, Curva, MUTACIONES, congelada() (+48 more)

### Community 56 - "pase.test.ts"
Cohesion: 0.16
Nodes (17): importar(), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv() (+9 more)

### Community 57 - "ref_node_path"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 58 - "limpieza.test.ts"
Cohesion: 0.11
Nodes (16): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), migrarRelicario(), TIPOS, Pieza (+8 more)

### Community 59 - "Capa 2 · Interfaz de Cristalización"
Cohesion: 0.18
Nodes (10): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación, Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual (+2 more)

### Community 60 - "escalado.test.ts"
Cohesion: 0.18
Nodes (9): Cómo quedó (fase 1A, para todos, sin la marca de beta), COMPRAS_ESQUIRLAS, gastado(), toparCristales(), ajustes, caliente(), conFuego(), i0 (+1 more)

### Community 61 - "Cómo quedó el Motor (fase 4, beta)"
Cohesion: 0.23
Nodes (17): Cómo quedó el Motor (fase 4, beta), abiertos(), elegirReparto(), moverBorde(), partes(), ponerBorde(), ponerParte(), posBorde() (+9 more)

### Community 62 - "historial.ts"
Cohesion: 0.29
Nodes (10): contarAvalancha(), Corrida, Historial, historialVacio(), limpiarHistorial(), MAX_CORRIDAS, muestraAvalancha(), num() (+2 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "Beta.svelte"
Cohesion: 0.10
Nodes (20): finCapa2(), DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, abierta, alCuerpo() (+12 more)

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.25
Nodes (14): Partida, AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg() (+6 more)

### Community 66 - "Temple.svelte"
Cohesion: 0.10
Nodes (18): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+10 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "lienzo.ts"
Cohesion: 0.24
Nodes (8): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, Escena, COLORES_PILA

### Community 70 - "sim_capa2.py"
Cohesion: 0.08
Nodes (19): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), l10(), pick_relic() (+11 more)

### Community 71 - "INDICE.md"
Cohesion: 0.14
Nodes (8): Capa 1 · La pila (física y pila visual), Física real que sostiene la economía, Pila visual, Antes de empezar: migración de partidas, Arquitectura, Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes)

### Community 72 - "pila.worker.ts"
Cohesion: 0.15
Nodes (11): Grilla, GRILLA_INICIAL, GrillaId, grillaPorId(), GRILLAS, fotos, libres, Pedido (+3 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.16
Nodes (10): TIPOS, cdp(), edge, errores, espera(), ev(), medir(), [modo, origen, archivo, out = '.', ahorro = 'normal'] (+2 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "relicario.ts"
Cohesion: 0.25
Nodes (16): Cómo quedó (fase 7, beta), ambar(), casilleros(), elegirSola(), encenderFuego(), fusionAutomatica(), inventarioLleno(), mejorNivel() (+8 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 78 - "elegir"
Cohesion: 0.27
Nodes (15): Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), tomar(), tomar(), devolverPulido(), elegir(), equiparMejores(), fusionables() (+7 more)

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
Cohesion: 0.19
Nodes (11): cdp(), edge, errores, ev(), foto(), medidas(), pend, scroll() (+3 more)

### Community 89 - "Arena"
Cohesion: 0.19
Nodes (4): Arena, costo(), efectivo(), extra()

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

### Community 98 - "reinicios.ts"
Cohesion: 0.24
Nodes (10): Capa, CAPAS, Clave, NUCLEO, Clave, conservadas(), permanentes(), Prestigio (+2 more)

### Community 99 - "automatCapas.ts"
Cohesion: 0.18
Nodes (12): AUTOS_BETA, COMPRAS_AUTO, EN_ORDEN, GrupoAuto, GRUPOS_AUTO, gruposVisibles(), tiene(), ve() (+4 more)

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 101 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "estratos.ts"
Cohesion: 0.15
Nodes (29): Cómo quedó la Ignición (fase 10, solo en la beta), precioLog10(), costoMejoraEscarchaLog10(), abrirEstrato(), abrirLlenos(), costoAbrir(), costoAbrirLog10(), costoMejora() (+21 more)

### Community 110 - "pulir"
Cohesion: 0.52
Nodes (7): pulirSel(), costoPulido(), costoPulidoLog10(), pieza(), puedePulir(), pulir(), esquirlas()

### Community 111 - "Histograma.svelte"
Cohesion: 0.18
Nodes (7): POR_DECADA, AV, { avalanchas }, casillas, recta, xMax, yMax

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.24
Nodes (11): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+3 more)

### Community 115 - "escarcha_reliquias.test.ts"
Cohesion: 0.11
Nodes (16): Antes del 2026-11-30, desenrollar(), etapaMotor(), redConFuego(), hablado(), caliente(), conFuego(), desde() (+8 more)

### Community 116 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "Pila"
Cohesion: 0.36
Nodes (3): Pila, cargar(), calcular()

### Community 120 - "ref_estratos.py"
Cohesion: 0.38
Nodes (4): caso(), cortar(), Fin, P_s0()

### Community 121 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.29
Nodes (7): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Inicio, Logros, Revelado progresivo (`revelado` en config), Tienda

### Community 122 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 123 - "fraccionAngulo"
Cohesion: 0.29
Nodes (6): fraccionAngulo(), fraccion(), lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 124 - "textos-2.0.py"
Cohesion: 0.24
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 125 - "iconos.mjs"
Cohesion: 0.29
Nodes (6): cdp(), edge, ev(), ICONOS, pend, ws

### Community 126 - "leerLog10"
Cohesion: 0.40
Nodes (4): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), leerLog10()

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.33
Nodes (6): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 129 - "Índice de la documentación"
Cohesion: 0.29
Nodes (7): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), General, No leer salvo pedido, Índice de la documentación

### Community 130 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.33
Nodes (6): El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 131 - "capa2/config.ts"
Cohesion: 0.50
Nodes (3): Config2, Defecto, Nodo

### Community 132 - "Capa 2 · Red"
Cohesion: 0.40
Nodes (5): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

### Community 133 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (5): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 134 - "Distribución: web, PWA, versión, comunidad"
Cohesion: 0.40
Nodes (5): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Arquitectura: mapa, deuda y objetivo"
Cohesion: 0.50
Nodes (4): 1. Mapa, 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo

### Community 137 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 138 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.50
Nodes (4): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple

### Community 139 - "motorRequisito.ts"
Cohesion: 0.29
Nodes (7): requisitoSector(), Sector, SECTORES, fichaSector(), COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 141 - "Pulido de la Capa 3 · Principios"
Cohesion: 0.50
Nodes (3): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar

### Community 142 - "La Red de fuego"
Cohesion: 0.50
Nodes (4): Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego

### Community 144 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 148 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 149 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.67
Nodes (3): Calibración (2026-11-30, `python balance/sim_capa3.py`), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 152 - "linea"
Cohesion: 0.67
Nodes (3): ex(), ey(), linea

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `pase.test.ts`, `guardado.ts`, `resumen.ts`, `capa2/defectos.ts`, `Opciones.svelte`, `sonido.ts`, `guias_capa3.test.ts`, `package.json`, `snapshots.mjs`, `CFG3`, `balance_capa3.test.ts`, `estratosLienzo.ts`, `ayudaCapas.ts`, `App.svelte`, `automatizacion.test.ts`, `optica.test.ts`, `desglose.ts`, `tick`, `pase.test.ts`, `limpieza.test.ts`, `escalado.test.ts`, `historial.ts`, `PopComunidad.svelte`, `lienzo.ts`, `pila.worker.ts`, `motorFuego.ts`, `ref_node_child_process`, `mantener.test.ts`, `reinicios.ts`, `escarcha_reliquias.test.ts`, `rafaga.test.ts`, `leerLog10`, `botones_capa.test.ts`, `motorRequisito.ts`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Defectos.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.10084033613445378 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `capa3/fuego.ts` to `sim_capa3.py`, `Escarcha.svelte`, `formato`, `motorPagina.ts`, `desglose.ts`, `tick`, `estratos.ts`, `Escalado e Ignición`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `clips.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08571428571428572 - nodes in this community are weakly interconnected._
- **Why does `soft_cristales()` connect `sim_capa3.py` to `capa3/fuego.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._