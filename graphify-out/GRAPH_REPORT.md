# Graph Report - Avalancha  (2026-12-23)

## Corpus Check
- 379 files · ~399,960 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 3683 nodes · 10630 edges · 170 communities (158 shown, 12 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 383 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aa4d0a8b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- secretos.test.ts
- guardado.ts
- Beta.svelte
- core/index.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- capa2/defectos.ts
- Opciones.svelte
- resumen.ts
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
- Fundicion.svelte
- Automatizacion.svelte
- miniPilas.ts
- formulas.ts
- Prompts 2 a 11
- Escarcha.svelte
- pilaVisual.ts
- Lienzo
- marcos.ts
- estratosLienzo.ts
- App.svelte
- Estadisticas.svelte
- Fuego
- Tabla.svelte
- ayuda
- Progreso
- INDICE.md
- Pulido de la Capa 3 · Principios
- formato
- Pila.svelte
- json
- INDICE.md
- red.ts
- ayudaCapas.ts
- Colapso.svelte
- capa3/fuego.ts
- l10
- src/main.ts
- ComoFunciona.svelte
- RelicarioResumen.svelte
- probe.py
- bifurcaciones.ts
- tick
- guardado.test.ts
- capturas-capa2.mjs
- limpieza.test.ts
- Ayuda.svelte
- MotorTemple.svelte
- Tabla.svelte
- historial.ts
- capturas-itch.mjs
- HitosFundicion.svelte
- PopComunidad.svelte
- Temple.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- fuego.test.ts
- sim_capa2.py
- recompensas.test.ts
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
- serializar
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Capa 2 · Relicario de Cristal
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
- geometrias_capa4.mjs
- anillo3.test.ts
- formato.ts
- apretarNodo
- arco
- Jugador
- motor.test.ts
- Capa 2 · Bucle, producción y balance
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- Avalancha — instrucciones para Claude Code
- Supernova, estética y puente a la Capa 5
- relicario_engarces.test.ts
- fraccionAngulo
- textos-2.0.py
- banda
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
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
- Capa 2 · Defectos
- ritmo_balance.md
- comprobar.sh
- limite.ts
- Colaborar en Avalancha
- balance_capa3.test.ts
- Pulido · Calor de la pila, dos temperaturas y Temple
- Sí
- cristal.ts
- El Vacío y π
- Capa 2 · Interfaz de Cristalización
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- README.md
- Capa 2 · Escarcha
- Capa 1 · Interfaz de la Arena
- defectos_cargas.md
- Pulido · Ritmo nuevo (10–12 h activas)
- Capa 1 · La pila (física y pila visual)
- Capa 2 · Estratos
- Capa 2 · Red
- Estilo: visual, sonido, accesibilidad y textos
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- logros.md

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
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/relicario.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 5-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`

## Communities (170 total, 12 thin omitted)

### Community 0 - "secretos.test.ts"
Cohesion: 0.16
Nodes (12): EFECTOS, LOGROS, SECRETOS, capicua(), contadoresVacios(), monocromo(), num(), transicion() (+4 more)

### Community 1 - "guardado.ts"
Cohesion: 0.08
Nodes (39): Receta: agregar una capa (Capa N), Antes del 2026-11-30, brasasEsquirlaFuego(), limitarTermostato(), redConFuego(), tVieja(), logrosConPremio(), CODIGO_BETA (+31 more)

### Community 2 - "Beta.svelte"
Cohesion: 0.29
Nodes (8): finCapa2(), ajustes, activas(), enviar(), eventosNuevos(), franja(), mirar(), sinRastreo()

### Community 3 - "core/index.ts"
Cohesion: 0.08
Nodes (20): break_infinity.js, svelte, vitest, INFINITO, State, campoInvalido(), Mecanica, AUTOS_BETA (+12 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (53): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+45 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (43): ajustar_reparto(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo(), comprar(), comprar_esquirlas() (+35 more)

### Community 7 - "capa2/defectos.ts"
Cohesion: 0.06
Nodes (79): En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargaHecha(), CARGAS, cargas1(), cargasAbiertas() (+71 more)

### Community 8 - "Opciones.svelte"
Cohesion: 0.05
Nodes (52): ANILLO3, brillo, { lista, ver }, ESCENAS, paletaBase(), GRANOS, { id }, activa (+44 more)

### Community 9 - "resumen.ts"
Cohesion: 0.16
Nodes (15): DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, desdeFoto(), RADIO_MIN, { onclick } (+7 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.07
Nodes (45): rueda(), MarcaBeta, instantanea(), avisoActivo(), uiMs(), abandonarDefectoYa(), arrancar(), cuadro() (+37 more)

### Community 11 - "strings/index.ts"
Cohesion: 0.05
Nodes (39): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), pulso(), Moneda, Via, irA(), MARCAS, max, s (+31 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (44): ancho, ARG_FUEGO, ARG_HIELO, arrastro, bifurca, caja, centro, COLORES (+36 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.05
Nodes (45): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), enApp() (+37 more)

### Community 14 - "clips.ts"
Cohesion: 0.15
Nodes (21): BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer() (+13 more)

### Community 15 - "PaseItch.svelte"
Cohesion: 0.10
Nodes (26): aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv(), LARGO_MAX_URL (+18 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.04
Nodes (69): Implementado (fase 8, 2026-12-01), Pulido · Defectos con giro, En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), opticaCargas(), lleno(), abierto, abrePieza(), AUTOS_ESTRATOS (+61 more)

### Community 18 - "guias_capa3.test.ts"
Cohesion: 0.11
Nodes (11): requisitoSector(), en, es, MecTxt, N, NodoTxt, fichaSector(), avanzada (+3 more)

### Community 19 - "play"
Cohesion: 0.13
Nodes (9): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog() (+1 more)

### Community 20 - "Relicario.svelte"
Cohesion: 0.08
Nodes (30): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+22 more)

### Community 21 - "package.json"
Cohesion: 0.05
Nodes (39): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+31 more)

### Community 22 - "Fundicion.svelte"
Cohesion: 0.10
Nodes (18): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+10 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (30): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), MODOS, Cantidad, COMPRAS_AUTO, EN_ORDEN, GrupoAuto (+22 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.08
Nodes (35): ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar(), circulo() (+27 more)

### Community 25 - "formulas.ts"
Cohesion: 0.06
Nodes (74): Cómo quedó (fase 6, beta), MUTACIONES, MutId, costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva() (+66 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.04
Nodes (71): Cómo quedó (fase 3, beta), DEFECTOS_11, costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), deshielo(), esquirlasPorSegundo() (+63 more)

### Community 28 - "pilaVisual.ts"
Cohesion: 0.06
Nodes (37): adentro, bin, fotos, granos, pila, radio, TAMANOS, Grilla (+29 more)

### Community 30 - "marcos.ts"
Cohesion: 0.17
Nodes (11): colorLluvia, dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), Toma, conMarco() (+3 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (25): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+17 more)

### Community 32 - "App.svelte"
Cohesion: 0.09
Nodes (20): accion(), alInf, alta, arrastre, comp, conFundir, def, entrando (+12 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (31): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+23 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.15
Nodes (14): lienzo(), e, ELEMENTOS, foto, fuertes, grupo(), nh, NOMBRES (+6 more)

### Community 37 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 38 - "Progreso"
Cohesion: 0.14
Nodes (12): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos (+4 more)

### Community 39 - "INDICE.md"
Cohesion: 0.11
Nodes (12): Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Pulido · Limpieza, Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta (+4 more)

### Community 40 - "Pulido de la Capa 3 · Principios"
Cohesion: 0.50
Nodes (3): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar

### Community 41 - "formato"
Cohesion: 0.10
Nodes (39): Las liberaciones (se abren en momentos distintos), Cómo quedó la Temperatura (fase 3, beta), ultimaCompresion(), umbralLog10(), densidad(), efectoCompra(), tipCompra(), tipAporte() (+31 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.08
Nodes (28): bajar(), cajaAlto, cajaAncho, comp, dedos, distancia(), Efecto, efecto() (+20 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (17): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+9 more)

### Community 44 - "INDICE.md"
Cohesion: 0.12
Nodes (6): Antes de empezar: migración de partidas, Espacio-tiempo (mitad de la capa), Constelación (antes, la Red), Nebulosa (antes, la Escarcha) y el Vidrio, Planetas (antes, las reliquias), Arquitectura

### Community 45 - "red.ts"
Cohesion: 0.27
Nodes (14): bajoHielo(), comprar(), oculto(), vistas, abierto(), compraGrande(), comprarRed(), comprarRedSolo() (+6 more)

### Community 46 - "ayudaCapas.ts"
Cohesion: 0.15
Nodes (18): POR_MEMORIA, COMPRAS_ESQUIRLAS, MEJORAS_HORNO, NODOS_FUEGO, SECTORES, proximoHito(), AUTOS_BETA, capasAyuda() (+10 more)

### Community 47 - "Colapso.svelte"
Cohesion: 0.10
Nodes (20): A, EJ, foto, g(), gana, H, largo(), MARCAS (+12 more)

### Community 48 - "capa3/fuego.ts"
Cohesion: 0.10
Nodes (60): En el código (fase 5, solo en la beta), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), Fase 9 (beta), cicloCargas(), enfriandoEf(), escarchaEterna() (+52 more)

### Community 49 - "l10"
Cohesion: 0.08
Nodes (10): Arena, costo_arena(), l10(), quad(), sublog(), Arena, sin_color(), costo() (+2 more)

### Community 50 - "src/main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.07
Nodes (68): anillos(), cascadaC(), cascadaEf(), caudal(), multAnillos(), multCascada(), multColor(), mutEf() (+60 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.09
Nodes (23): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+15 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "bifurcaciones.ts"
Cohesion: 0.14
Nodes (24): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada(), ecoFrio() (+16 more)

### Community 55 - "tick"
Cohesion: 0.08
Nodes (59): Progreso fuera de línea (las dos capas), Cómo quedó el Escalado (fase 9, solo en la beta), autoActivo(), comprimir(), puedeComprimir(), congelada(), energiaPorGrano(), enInfinito() (+51 more)

### Community 56 - "guardado.test.ts"
Cohesion: 0.10
Nodes (33): Puerta de la beta (fase 1B), Almacen, BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo(), leerAntesDeBeta() (+25 more)

### Community 57 - "capturas-capa2.mjs"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 58 - "limpieza.test.ts"
Cohesion: 0.21
Nodes (12): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), migrarRelicario(), completar(), leerRelicario() (+4 more)

### Community 59 - "Ayuda.svelte"
Cohesion: 0.16
Nodes (18): Guías, a, anillo, caja, cerrar(), clave, rotulo, t (+10 more)

### Community 60 - "MotorTemple.svelte"
Cohesion: 0.20
Nodes (7): UMBRALES_TEMPLE, hayTermo, prox, s, T, termo, th

### Community 61 - "Tabla.svelte"
Cohesion: 0.18
Nodes (15): LLAMA, RGB, crear(), dibujarEspectro(), Linea, LINEAS, MAX, VISIBLE (+7 more)

### Community 62 - "historial.ts"
Cohesion: 0.26
Nodes (12): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+4 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "HitosFundicion.svelte"
Cohesion: 0.20
Nodes (9): HITOS_HECHOS, desde, f, ganados, lista, p, prox, s (+1 more)

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.24
Nodes (14): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+6 more)

### Community 66 - "Temple.svelte"
Cohesion: 0.07
Nodes (28): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+20 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "fuego.test.ts"
Cohesion: 0.20
Nodes (4): caliente(), enTope(), MARCA, SIM

### Community 70 - "sim_capa2.py"
Cohesion: 0.11
Nodes (17): caso(), cortar(), Fin, P_s0(), addlog(), do_shop(), esq_items(), infinity_reward() (+9 more)

### Community 71 - "recompensas.test.ts"
Cohesion: 0.06
Nodes (72): Automatización (de todo el juego), Panel, Qué se desbloquea, Cómo quedó la Ignición (fase 10, solo en la beta), Cómo quedó (fase 1A, para todos, sin la marca de beta), autoDisponible(), encenderTodo(), umbralDe() (+64 more)

### Community 72 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.12
Nodes (13): errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], TIPOS, cdp(), edge, errores, espera() (+5 more)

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
Cohesion: 0.17
Nodes (26): Inventario, Cómo quedó (fase 7, beta), disolverSel(), acomodar(), ambar(), casilleros(), conFoto(), conRel() (+18 more)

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

### Community 89 - "serializar"
Cohesion: 0.11
Nodes (17): COPIA_TOPE, exportar(), importar(), serializar(), recargar(), enTope(), fundida(), ida() (+9 more)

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

### Community 95 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.40
Nodes (5): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.11
Nodes (24): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+16 more)

### Community 97 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 98 - "estadoInicial"
Cohesion: 0.09
Nodes (30): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Capa, CAPAS, Clave (+22 more)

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
Cohesion: 0.29
Nodes (6): Automat, conAuto(), conRed(), disparo(), rico, soloMemoria

### Community 104 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "Opciones.svelte"
Cohesion: 0.06
Nodes (33): COLORES_DALTONISMO, FONDOS, MARCOS, PALETAS, REDES, capaDe(), logroDe(), activa (+25 more)

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.20
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.40
Nodes (5): DIAG, GEO, [L, W, M, SEED], medir(), xr()

### Community 110 - "anillo3.test.ts"
Cohesion: 0.29
Nodes (11): pulirSel(), costoPulido(), costoPulidoLog10(), equipadas(), espacios(), lava(), pieza(), puedePulir() (+3 more)

### Community 111 - "formato.ts"
Cohesion: 0.10
Nodes (21): POR_DECADA, BANDA, binario(), cientifica(), CUADROS, dec(), exponente(), grupo() (+13 more)

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 115 - "motor.test.ts"
Cohesion: 0.16
Nodes (25): Cómo quedó el Motor (fase 4, beta), abiertos(), desenrollar(), elegirReparto(), etapaMotor(), moverBorde(), partes(), ponerBorde() (+17 more)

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
Nodes (32): encender(), tomar(), tomar(), comprarFuegoYa(), tomar(), abrir(), ACORDES, aplicarVolumen() (+24 more)

### Community 120 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 121 - "Supernova, estética y puente a la Capa 5"
Cohesion: 0.33
Nodes (4): Estética del vacío, La Supernova (fin de la capa), Puente a la Capa 5, Supernova, estética y puente a la Capa 5

### Community 122 - "relicario_engarces.test.ts"
Cohesion: 0.40
Nodes (5): TIPOS, conDosCauce(), i0, pz(), tipos()

### Community 123 - "fraccionAngulo"
Cohesion: 0.29
Nodes (6): fraccionAngulo(), fraccion(), lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 124 - "textos-2.0.py"
Cohesion: 0.24
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 125 - "banda"
Cohesion: 0.24
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.33
Nodes (5): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio)

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "elegir"
Cohesion: 0.15
Nodes (19): Fusión, Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), 2026-11-30, Estado (2026-12-23), devolverPulido(), elegir(), equiparMejores() (+11 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 130 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.33
Nodes (6): El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 131 - "color.ts"
Cohesion: 0.28
Nodes (13): gris(), aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro() (+5 more)

### Community 132 - "Debug.svelte"
Cohesion: 0.16
Nodes (10): RITMO_MAX, IDS, finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos (+2 more)

### Community 133 - "estrella.ts"
Cohesion: 0.14
Nodes (16): pintar, nucleo, pintar, BRILLO, CALOR, crearEstrella(), Foto, lineal() (+8 more)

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
Cohesion: 0.53
Nodes (4): Sector, COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "La Red de fuego"
Cohesion: 0.50
Nodes (4): Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (4): Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 142 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 143 - "Capa 2 · Defectos"
Cohesion: 0.40
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 144 - "ritmo_balance.md"
Cohesion: 0.40
Nodes (5): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "limite.ts"
Cohesion: 0.24
Nodes (9): Capa 1 · Compresión e Infinito, Compresión, Infinito, Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), crearAtenuador(), crearLimite() (+1 more)

### Community 148 - "balance_capa3.test.ts"
Cohesion: 0.08
Nodes (39): Cómo quedó (fase 3, solo en la beta), Pulido · Las Brasas, de nuevo, Hecho (2026-11-30, rama `julian/hitos-fundicion`), Capa 2 (Fuego, en beta), compresionesConservadas(), Bifurcacion, brasasAlFundir(), costoRefrigeranteLog10() (+31 more)

### Community 149 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.50
Nodes (4): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple

### Community 150 - "Sí"
Cohesion: 0.15
Nodes (13): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+5 more)

### Community 152 - "El Vacío y π"
Cohesion: 0.40
Nodes (4): Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior), Que no se pueda romper (adentro no se reinicia nada)

### Community 153 - "Capa 2 · Interfaz de Cristalización"
Cohesion: 0.40
Nodes (5): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación

### Community 156 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 157 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (3): Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 159 - "Capa 2 · Escarcha"
Cohesion: 0.67
Nodes (3): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

### Community 160 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.29
Nodes (7): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Revelado progresivo (`revelado` en config), Tienda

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

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `secretos.test.ts`, `guardado.ts`, `capa2/defectos.ts`, `Opciones.svelte`, `juego.svelte.ts`, `PaseItch.svelte`, `Estratos.svelte`, `guias_capa3.test.ts`, `package.json`, `Automatizacion.svelte`, `formulas.ts`, `Escarcha.svelte`, `pilaVisual.ts`, `marcos.ts`, `estratosLienzo.ts`, `ayudaCapas.ts`, `ComoFunciona.svelte`, `bifurcaciones.ts`, `tick`, `guardado.test.ts`, `historial.ts`, `PopComunidad.svelte`, `fuego.test.ts`, `recompensas.test.ts`, `motorFuego.ts`, `ref_node_child_process`, `serializar`, `mantener.test.ts`, `estadoInicial`, `automatizacion.test.ts`, `anillo3.test.ts`, `motor.test.ts`, `rafaga.test.ts`, `relicario_engarces.test.ts`, `botones_capa.test.ts`, `elegir`, `color.ts`, `estrella.ts`, `seleccion.test.ts`, `motor_requisito.test.ts`, `limite.ts`, `balance_capa3.test.ts`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `guardado.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Why does `svelte` connect `core/index.ts` to `Beta.svelte`, `Motor.svelte`, `strings/index.ts`, `Instalar.svelte`, `Estratos.svelte`, `Relicario.svelte`, `package.json`, `Automatizacion.svelte`, `App.svelte`, `Tabla.svelte`, `Pila.svelte`, `src/main.ts`, `Tabla.svelte`, `PopComunidad.svelte`, `MiniPila.svelte`, `serializar`, `Opciones.svelte`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `core/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0782608695652174 - nodes in this community are weakly interconnected._
- **Why does `formato()` connect `formato` to `guardado.ts`, `core/index.ts`, `Motor.svelte`, `capa2/defectos.ts`, `resumen.ts`, `juego.svelte.ts`, `strings/index.ts`, `Red.svelte`, `PaseItch.svelte`, `Estratos.svelte`, `guias_capa3.test.ts`, `Relicario.svelte`, `Fundicion.svelte`, `Automatizacion.svelte`, `formulas.ts`, `Escarcha.svelte`, `App.svelte`, `Estadisticas.svelte`, `Pila.svelte`, `capa3/fuego.ts`, `ComoFunciona.svelte`, `tick`, `Temple.svelte`, `Opciones.svelte`, `formato.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._