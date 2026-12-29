# Graph Report - Avalancha  (2026-12-29)

## Corpus Check
- 490 files · ~556,010 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .bin 5, (none) 3)

## Summary
- 5054 nodes · 15106 edges · 179 communities (161 shown, 18 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 491 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `22ebf3a7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sim_capa4.py
- pantallas/Vacio.svelte
- guardado.ts
- Espacio.svelte
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- capa2/defectos.ts
- Logros.svelte
- renumerar.py
- juego.svelte.ts
- logros.ts
- Red.svelte
- Instalar.svelte
- Elementos.svelte
- Tabla.svelte
- CFG4
- PilaVisual
- PaseItch.svelte
- play
- pantallas/Colapso.svelte
- resumen.ts
- clips.ts
- Automatizacion.svelte
- miniPilas.ts
- Vigia
- Prompts 2 a 11
- Escarcha.svelte
- EstratosLienzo
- Estrella
- comunidad.ts
- estratosLienzo.ts
- App.svelte
- Estadisticas.svelte
- Debug.svelte
- Fuego
- svelte
- historial.ts
- Lamina.svelte
- Planetas.svelte
- Lienzo
- strings/index.ts
- Pila.svelte
- json
- sonido.ts
- Player
- ayudaCapas.ts
- redConFuego
- grillas.ts
- Arena
- capturas-cinematicas.mjs
- Opciones.svelte
- capa3/fuego.ts
- ayudas.svelte.ts
- Capa 2 · Interfaz de Cristalización
- Estratos.svelte
- bot4.ts
- Escalado e Ignición
- Relicario.svelte
- Paneles.svelte
- confiabilidad.test.ts
- tope.test.ts
- RelicarioResumen.svelte
- capturas-itch.mjs
- INDICE.md
- banda
- juego.test.ts
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- Cómo quedó el Motor (fase 4, beta)
- motorFuego.ts
- package.json
- src/main.ts
- medir-estratos.mjs
- ref_node_fs
- capturas-defectos-pila.mjs
- abierto
- compilerOptions
- estadoInicial
- capturas-temple.mjs
- medir-destellos.mjs
- redCaras.ts
- HitosFundicion.svelte
- MiniPila.svelte
- ref_node_child_process
- capturas-defectos.mjs
- capturas-estratos.mjs
- capturas-motor-ficha.mjs
- capturas-parche.mjs
- core/index.ts
- Numero.svelte
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Conexiones.svelte
- medir-capa3.mjs
- capturas-itch-capa4.mjs
- estadisticasAnonimas.ts
- mantener.test.ts
- Capa 1 · Economía (fórmulas y balance)
- probe.py
- capturas-fundir.mjs
- mantener
- Índice de la documentación
- cursores.mjs
- Arquitectura: mapa, deuda y objetivo
- capturas-visual.mjs
- El Vacío y π
- Pulido · Ritmo nuevo (10–12 h activas)
- capa4/vacio.ts
- Progreso
- ComoFunciona.svelte
- capturas-pulido.mjs
- bot4.worker.ts
- MotorFlujo.svelte
- geometrias_capa4.mjs
- .vestir
- Avalancha — novedades
- Rendimiento y batería
- arco
- capturas-ios-app.mjs
- IconoTipo.svelte
- memoria
- constelacion.ts
- relicario.ts
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- Sí
- Capa 2 · Relicario de Cristal
- rafaga.test.ts
- Jugador
- seleccion.test.ts
- graficos-itch.mjs
- Expansion.svelte
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- Capas.svelte
- partida50.mjs
- medir-rendimiento.mjs
- Ritmo, balance e implementación
- PopComunidad.svelte
- comprobar.sh
- Colaborar en Avalancha
- formato
- efectoTipo
- cristal.ts
- Antes del 2026-11-30
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- recompensas.test.ts
- README.md
- mover1
- bot3.ts
- Capa 2 · Bucle, producción y balance
- pulido/mapa.md
- capturas-capa2.mjs
- Criticalidad.svelte
- Capa 2 · Estratos
- sectores.ts
- Capa 1 · La pila (física y pila visual)
- Capa 2 · Defectos
- Capa 2 · Red
- cuadro
- Logros que son progresión (todas las capas)
- Estilo: visual, sonido, accesibilidad y textos
- lupaA
- Avalancha — Capa 4: Vacío (diseño)
- Ayuda.svelte
- estrella.ts
- espacio_tiempo.md
- planetas.md
- capturas-2.0.mjs
- Jugador
- MotorBifurcaciones.svelte

## God Nodes (most connected - your core abstractions)
1. `State` - 148 edges
2. `estadoInicial()` - 135 edges
3. `tick()` - 119 edges
4. `deserializar()` - 103 edges
5. `vitest` - 98 edges
6. `break_infinity.js` - 93 edges
7. `formato()` - 83 edges
8. `txt` - 75 edges
9. `jugar2()` - 72 edges
10. `formatoMult()` - 71 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Cómo está hecho (prompt 5, beta)` --references--> `fundir_nucleo()`  [INFERRED]
  docs/capa4/tabla_periodica.md → balance/sim_capa4.py
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Qué es` --references--> `finCapa2()`  [INFERRED]
  docs/capa2/bucle_y_balance.md → src/capas/capa2/infinito.ts

## Import Cycles
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/core/gravedad.ts -> src/capas/capa1/formulas.ts`
- 2-file cycle: `src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa2/estratos.ts`
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/core/gravedad.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/relicario.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 3-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa3/fuego.ts -> src/core/gravedad.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/core/gravedad.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/relicario.ts -> src/capas/capa3/fuego.ts -> src/core/gravedad.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/relicario.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 4-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`
- 5-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/core/gravedad.ts -> src/capas/capa1/formulas.ts`
- 5-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa2/escarcha.ts -> src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa3/hitos.ts -> src/capas/capa1/formulas.ts`

## Communities (179 total, 18 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.04
Nodes (58): addlog(), ablandar(), acierto(), acomodar(), avanzar_gigantes(), avanzar_oscura(), bot_anti(), bot_vacio() (+50 more)

### Community 1 - "pantallas/Vacio.svelte"
Cohesion: 0.04
Nodes (82): implosionar(), puedeImplosionar(), MEJORAS_ESPACIO, altoLista, altoPanel, altoPi, bajo, comprar() (+74 more)

### Community 2 - "guardado.ts"
Cohesion: 0.07
Nodes (39): esBifurcacion(), brasasEsquirlaFuego(), limitarTermostato(), sinCompras(), tVieja(), CODIGO_BETA, contadores(), COPIA_CADA_MS (+31 more)

### Community 3 - "Espacio.svelte"
Cohesion: 0.05
Nodes (39): A, EJ, foto, g(), gana, H, largo(), MARCAS (+31 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (52): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+44 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (47): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+39 more)

### Community 7 - "capa2/defectos.ts"
Cohesion: 0.05
Nodes (96): En el juego (fase 8, 2026-11-26, solo en la beta), 2026-11-30, abierto(), baseAnillo(), cargaActual(), cargaHecha(), CARGAS, cargas1() (+88 more)

### Community 8 - "Logros.svelte"
Cohesion: 0.07
Nodes (31): brillo, { lista, ver }, paletaBase(), GRANOS, { id }, activa, avisar, CAPAS (+23 more)

### Community 9 - "renumerar.py"
Cohesion: 0.11
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 10 - "juego.svelte.ts"
Cohesion: 0.05
Nodes (27): Medidas, reliquiasPorInfinito(), unaDeCada(), MarcaBeta, almacenLocal, ARENA, auto, caminoInfinito() (+19 more)

### Community 11 - "logros.ts"
Cohesion: 0.07
Nodes (32): ANILLO3, Pide, ESCENAS, revisarLogros(), conIgnicion(), conNumero(), cumple4(), CURSOR_CAPA (+24 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (51): ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, argEstelar(), arrastro, bifurca, caja (+43 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.08
Nodes (36): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), exportar(), urlConPase() (+28 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (52): acercar(), anchoTira, arrastrar(), arrastro, comprar(), dedos, derecho(), e (+44 more)

### Community 15 - "Tabla.svelte"
Cohesion: 0.06
Nodes (47): e, ELEMENTOS, foto, fuertes, gris(), grupo(), LLAMA, nh (+39 more)

### Community 16 - "CFG4"
Cohesion: 0.06
Nodes (55): autoActivo(), apuntar(), avanzarOscura(), conOscura(), mediciones(), MEJORAS_OSCURA, velocidadKepler(), velocidadReal() (+47 more)

### Community 17 - "PilaVisual"
Cohesion: 0.06
Nodes (4): radioTope(), Respuesta, PilaVisual, C

### Community 18 - "PaseItch.svelte"
Cohesion: 0.08
Nodes (27): aB64(), codificarPase(), deB64(), decodificarPase(), FalloPase, fnv(), leerCodigo(), pasar() (+19 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (13): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+5 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.06
Nodes (43): A, abierta, alto, altoPie, ANCHO, bajo, brillo, cabeza (+35 more)

### Community 21 - "resumen.ts"
Cohesion: 0.16
Nodes (15): circulo(), Ctx, marco(), sacarFoto(), Toma, fotoEstrella(), desdeFoto(), RADIO_MIN (+7 more)

### Community 22 - "clips.ts"
Cohesion: 0.07
Nodes (35): colorLluvia, dibujarMarco(), RITMO_MAX, css(), BRILLO, canvas1080(), cierre(), clamp() (+27 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (32): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), AUTOS_BETA, Cantidad, COMPRAS_AUTO, EN_ORDEN, GrupoAuto (+24 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.07
Nodes (38): ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar(), circulo() (+30 more)

### Community 25 - "Vigia"
Cohesion: 0.16
Nodes (8): capicua(), contadoresVacios(), monocromo(), num(), transicion(), Vigia, volviste(), vigia()

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.04
Nodes (58): DEFECTOS_11, alcance, CELDAS, crece(), D, efectoCompra(), efectoEn(), enPolvo (+50 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.15
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 29 - "Estrella"
Cohesion: 0.06
Nodes (5): estrella(), espacio_nuevo(), estira(), Estrella, materia()

### Community 30 - "comunidad.ts"
Cohesion: 0.18
Nodes (9): APOYAR, DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, { onclick, apoyar = false }, apoyo (+1 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (26): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+18 more)

### Community 32 - "App.svelte"
Cohesion: 0.06
Nodes (33): Capa 1 · Compresión e Infinito, Compresión, Infinito, tecla(), todo(), PX_MAX, alInf, alta (+25 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.07
Nodes (29): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+21 more)

### Community 34 - "Debug.svelte"
Cohesion: 0.09
Nodes (49): ignicion(), colapsar(), colapsoAutoListo(), compresionNucleo(), entrarCapa4(), masaAlColapsar(), masaColapso(), proximoColapso() (+41 more)

### Community 36 - "svelte"
Cohesion: 0.10
Nodes (12): svelte, BETA_ABIERTA, COPIA_CAPA4, abierta, alCuerpo(), codigo, mal, noSeEscribio (+4 more)

### Community 37 - "historial.ts"
Cohesion: 0.24
Nodes (13): contarAvalancha(), Corrida, Historial, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha() (+5 more)

### Community 38 - "Lamina.svelte"
Cohesion: 0.14
Nodes (8): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, alCuerpo(), { T, titulo, tabla, si, no, aceptar, cerrar, error = '' }

### Community 39 - "Planetas.svelte"
Cohesion: 0.04
Nodes (83): nivelEngarzado(), tiposReliquia(), Planeta, polvo(), alcance, alineacion(), w(), alto (+75 more)

### Community 41 - "strings/index.ts"
Cohesion: 0.07
Nodes (25): POR_MEMORIA, COMPRAS_ESQUIRLAS, proximamente(), en, es, MecTxt, N, NodoTxt (+17 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.05
Nodes (47): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), Reglas vigentes, bajar(), cajaAlto, cajaAncho, cayendo, comp, cuadro() (+39 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (29): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+21 more)

### Community 44 - "sonido.ts"
Cohesion: 0.16
Nodes (32): comprar(), abrir(), abrirCine(), ACORDES, aplicarVolumen(), arenita(), avalancha(), azar() (+24 more)

### Community 45 - "Player"
Cohesion: 0.08
Nodes (5): bonos(), Bonos, por(), Player, Fuego

### Community 46 - "ayudaCapas.ts"
Cohesion: 0.17
Nodes (13): empuje(), canalCon(), fuentesCanal(), masaLog10(), CapaAyuda, d(), e(), lista() (+5 more)

### Community 47 - "redConFuego"
Cohesion: 0.09
Nodes (21): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo, Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2, Los 7 principios (+13 more)

### Community 48 - "grillas.ts"
Cohesion: 0.04
Nodes (64): adentro, bin, fotos, granos, pila, radio, TAMANOS, U_GEO (+56 more)

### Community 49 - "Arena"
Cohesion: 0.08
Nodes (8): Arena, costo_arena(), quad(), sublog(), Arena, costo(), efectivo(), extra()

### Community 50 - "capturas-cinematicas.mjs"
Cohesion: 0.12
Nodes (8): fallas, [out = 'capturas/pulido/f3', n = 'pc'], url, vite, [donde = 'local', modos = 'normal', solo], MODOS, PANTALLAS, REAL

### Community 51 - "Opciones.svelte"
Cohesion: 0.05
Nodes (46): COLORES_DALTONISMO, EFECTOS, FONDOS, PALETAS, REDES, borrarPartida(), reemplazarPartida(), volverDeLaBeta() (+38 more)

### Community 52 - "capa3/fuego.ts"
Cohesion: 0.04
Nodes (135): Cómo quedó el Escalado (fase 9, solo en la beta), En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Implementado (fase 8, 2026-12-01), En el juego (2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta) (+127 more)

### Community 53 - "ayudas.svelte.ts"
Cohesion: 0.07
Nodes (49): abierta(), automatica(), cerrada, claveAuto(), compra(), enTienda, filas, items (+41 more)

### Community 54 - "Capa 2 · Interfaz de Cristalización"
Cohesion: 0.40
Nodes (5): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación

### Community 55 - "Estratos.svelte"
Cohesion: 0.07
Nodes (32): abierto, AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel(), conPieza(), d (+24 more)

### Community 56 - "bot4.ts"
Cohesion: 0.07
Nodes (54): avanzarEspacio(), costoEspacio(), hayMejoraEspacio(), mejorarEspacio(), puedeEspacio(), topeEspacio(), comprarEstelar(), costoEstelar() (+46 more)

### Community 57 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 58 - "Relicario.svelte"
Cohesion: 0.08
Nodes (27): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+19 more)

### Community 59 - "Paneles.svelte"
Cohesion: 0.15
Nodes (11): almacenLocal, abierto, afuera(), cerrar(), crecio(), mas(), por(), danado (+3 more)

### Community 60 - "confiabilidad.test.ts"
Cohesion: 0.11
Nodes (31): Puerta de la beta (fase 1B), campoInvalido(), Almacen, codigoValido(), entrarBeta(), hashCodigo(), leerAntesDeBeta(), normalizarCodigo() (+23 more)

### Community 61 - "tope.test.ts"
Cohesion: 0.22
Nodes (5): Antes de empezar: migración de partidas, Cómo quedó (fase 1A, para todos, sin la marca de beta), gastado(), toparCristales(), COPIA_TOPE

### Community 62 - "RelicarioResumen.svelte"
Cohesion: 0.12
Nodes (16): grado(), color(), COLORES, filas, grado(), guardadas, huecos, inventario (+8 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "INDICE.md"
Cohesion: 0.14
Nodes (5): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla, Arquitectura, Receta: agregar una capa (Capa N)

### Community 65 - "banda"
Cohesion: 0.25
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 66 - "juego.test.ts"
Cohesion: 0.18
Nodes (11): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Iconos y paneles, Inicio, Revelado progresivo (`revelado` en config), Tienda, esAuto(), revelar() (+3 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "Cómo quedó el Motor (fase 4, beta)"
Cohesion: 0.19
Nodes (21): Cómo quedó el Motor (fase 4, beta), Antes del 2026-11-30, abiertos(), desenrollar(), elegirReparto(), etapaMotor(), fraccionAngulo(), moverBorde() (+13 more)

### Community 70 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 71 - "package.json"
Cohesion: 0.08
Nodes (29): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+21 more)

### Community 72 - "src/main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 73 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.03
Nodes (44): playwright-core, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], fallas, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_criticalidad', solo], fallas (+36 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "abierto"
Cohesion: 0.22
Nodes (11): bajoHielo(), efecto(), nombre(), nombres(), oculto(), titulo(), valores(), vistas (+3 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals (+8 more)

### Community 78 - "estadoInicial"
Cohesion: 0.08
Nodes (34): Capa, CAPAS, Clave, NUCLEO, Clave, conservadas(), permanentes(), Prestigio (+26 more)

### Community 79 - "capturas-temple.mjs"
Cohesion: 0.18
Nodes (12): cdp(), edge, errores, ev(), foto(), fps(), pend, perfil (+4 more)

### Community 80 - "medir-destellos.mjs"
Cohesion: 0.15
Nodes (12): cdp(), cuadros, edge, errores, ESCENARIOS, ev(), pend, perfil (+4 more)

### Community 81 - "redCaras.ts"
Cohesion: 0.23
Nodes (15): brasas, lineas, ramas, vecinos(), cache, cara(), EMBLEMA, fuera() (+7 more)

### Community 82 - "HitosFundicion.svelte"
Cohesion: 0.16
Nodes (12): HITOS_HECHOS, LISTA_HITOS, proximoHito(), desde, f, ganados, lista, p (+4 more)

### Community 83 - "MiniPila.svelte"
Cohesion: 0.19
Nodes (15): COLOR_CSS, activas, caidos, clic(), cola, derrumbar(), derrumbes, encolar() (+7 more)

### Community 84 - "ref_node_child_process"
Cohesion: 0.07
Nodes (22): abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS, cdp(), edge, errores (+14 more)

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

### Community 89 - "core/index.ts"
Cohesion: 0.04
Nodes (78): break_infinity.js, vitest, CFG1, INFINITO, CFG2, MEJORAS_ESCARCHA, entrarDefecto(), NIVEL_MAX_RED (+70 more)

### Community 90 - "Numero.svelte"
Cohesion: 0.33
Nodes (8): meta, paso(), ver, { x }, CONTAR_MS, entre(), esSalto(), log()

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
Cohesion: 0.13
Nodes (18): sector(), conPiel(), enCielo(), lugarPiel(), nombrePiel(), chip(), Destino, dice (+10 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "capturas-itch-capa4.mjs"
Cohesion: 0.18
Nodes (14): abrir(), cuadros, [dev = 'http://localhost:5173', prod = 'http://localhost:4173', out = 'marketing/itch/capa4'], dir, errores, espera(), guias, ir() (+6 more)

### Community 98 - "estadisticasAnonimas.ts"
Cohesion: 0.39
Nodes (7): finCapa2(), activas(), enviar(), eventosNuevos(), franja(), mirar(), sinRastreo()

### Community 99 - "mantener.test.ts"
Cohesion: 0.13
Nodes (16): Cómo se ve, compraGrande(), apretarNodo(), cortar(), down(), move(), otro(), paso() (+8 more)

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 101 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "mantener"
Cohesion: 0.36
Nodes (5): mantener(), cortar(), down(), move(), paso()

### Community 104 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (pública desde la 3.0; los docs que dicen "beta" cuentan cómo se hizo; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "Arquitectura: mapa, deuda y objetivo"
Cohesion: 0.40
Nodes (5): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo

### Community 107 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 108 - "El Vacío y π"
Cohesion: 0.40
Nodes (5): Cómo se juega, El Vacío y π, En el juego (prompt 8, detrás de la beta), Las geometrías (lineales, cada una mejor que la anterior), Que no se pueda romper (adentro no se reinicia nada)

### Community 109 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 110 - "capa4/vacio.ts"
Cohesion: 0.06
Nodes (70): pulso, antiarenaSola(), brasasRebobinar(), hayAntiarena(), puedeRebobinar(), rebobinar(), Canal, CANALES (+62 more)

### Community 111 - "Progreso"
Cohesion: 0.14
Nodes (12): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos (+4 more)

### Community 112 - "ComoFunciona.svelte"
Cohesion: 0.05
Nodes (104): Cómo quedó (fase 6, beta), Cómo quedó la Temperatura (fase 3, beta), anillos(), cascadaC(), cascadaEf(), caudal(), costoCascada(), costoCaudal() (+96 more)

### Community 113 - "capturas-pulido.mjs"
Cohesion: 0.06
Nodes (28): enIgnicion(), fallas, MITAD, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_colapso', solo], abrir(), cola, [donde = 'local', out = 'capturas/pulido/despues', solo = 'pc,celu,chico', filtro = '', locale = 'es-AR'] (+20 more)

### Community 115 - "MotorFlujo.svelte"
Cohesion: 0.07
Nodes (23): Moneda, Via, corre(), cuanto(), monedas, mueve, ritmo(), s (+15 more)

### Community 116 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (7): correr(), DIAG, GEO, hex(), radial(), RECTOS, xy()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.17
Nodes (11): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, 2026-12-28 · versión 3.0.1 (+3 more)

### Community 119 - "Rendimiento y batería"
Cohesion: 0.67
Nodes (3): Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes)

### Community 120 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 121 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 124 - "constelacion.ts"
Cohesion: 0.29
Nodes (5): Astro, CLASES, CONSTELACION, ESTRELLA, [RA0, D0]

### Community 125 - "relicario.ts"
Cohesion: 0.08
Nodes (62): Fusión, Inventario, Cómo quedó (fase 7, beta), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), cerrarInfinito(), disolverSel(), engarzarSel() (+54 more)

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.20
Nodes (8): Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Cómo está hecho (prompt 6, beta), Los otros 18 (2026-12-25, beta; efectos aprobados por Feli), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "Sí"
Cohesion: 0.08
Nodes (23): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`) (+15 more)

### Community 129 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.40
Nodes (5): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 130 - "rafaga.test.ts"
Cohesion: 0.22
Nodes (8): Ráfaga y toques (pulido final, 2026-12-28), CICLO_MS, Pico, PICO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 132 - "seleccion.test.ts"
Cohesion: 0.23
Nodes (5): gota(), LUZ_ESTRATO(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "graficos-itch.mjs"
Cohesion: 0.33
Nodes (7): CAPAS, cruda(), cuarteada(), dato(), disco(), letra(), PIEZAS

### Community 134 - "Expansion.svelte"
Cohesion: 0.05
Nodes (49): Antiarena (Escandio), MEJORAS_ANTIARENA, MEJORAS_EXPANSION, a, alto, caer(), H, hacer() (+41 more)

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.25
Nodes (7): Cómo quedó en el juego, Dos temperaturas, El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible, colapso()

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "Capas.svelte"
Cohesion: 0.04
Nodes (50): frenos(), alCuerpo(), { arena = false }, descargar(), preguntar, primera, puede, resumen (+42 more)

### Community 139 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.08
Nodes (16): TIPOS, [dir, dev = 'http://localhost:5173'], srv, TIPOS, cdp(), edge, errores, espera() (+8 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.25
Nodes (8): Antes: con 7 niveles estelares (2026-12-24), Cómo se recalibró (2026-12-25), Lo que dan el simulador y el juego (2026-12-25), Plan de implementación, Qué tenía mal el simulador (corregido el 2026-12-24), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas)

### Community 144 - "PopComunidad.svelte"
Cohesion: 0.21
Nodes (16): instalar, AvisoComunidad, avisoVacio(), CADA_S, contar(), esApoyo(), leerAviso(), mostrado() (+8 more)

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 149 - "formato"
Cohesion: 0.09
Nodes (30): esq(), abrePieza(), costoTexto(), cuesta(), vale(), e10(), POR_DECADA, BANDA (+22 more)

### Community 150 - "efectoTipo"
Cohesion: 0.17
Nodes (12): El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor, efecto(), totales (+4 more)

### Community 152 - "Antes del 2026-11-30"
Cohesion: 0.11
Nodes (19): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Cuándo y cómo, Guardado (+11 more)

### Community 157 - "recompensas.test.ts"
Cohesion: 0.04
Nodes (103): Automatización (de todo el juego), Panel, Qué se desbloquea, Progreso fuera de línea (las dos capas), Cómo quedó la Ignición (fase 10, solo en la beta), Las liberaciones (se abren en momentos distintos), Hecho (2026-11-30, rama `julian/hitos-fundicion`), autoDisponible() (+95 more)

### Community 159 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 161 - "bot3.ts"
Cohesion: 0.07
Nodes (72): Capa 2 (Fuego, en beta), comprimir(), puedeComprimir(), MUTACIONES, congelada(), enInfinito(), infinitoRoto(), comprar() (+64 more)

### Community 162 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 163 - "pulido/mapa.md"
Cohesion: 0.08
Nodes (20): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Escarcha eterna (Frío con fuego), Fase 11 (auditoría), Cómo quedó (fase 3, solo en la beta), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero) (+12 more)

### Community 164 - "capturas-capa2.mjs"
Cohesion: 0.09
Nodes (20): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+12 more)

### Community 165 - "Criticalidad.svelte"
Cohesion: 0.08
Nodes (48): MEJORAS_CRITICALIDAD, alto, c, cambiar(), DECADAS, falta, GIGANTE, H (+40 more)

### Community 169 - "Capa 2 · Estratos"
Cohesion: 0.33
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 170 - "sectores.ts"
Cohesion: 0.29
Nodes (7): requisitoSector(), Sector, fichaSector(), COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 172 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.40
Nodes (4): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual

### Community 173 - "Capa 2 · Defectos"
Cohesion: 0.40
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 174 - "Capa 2 · Red"
Cohesion: 0.50
Nodes (4): Capa 2 · Red, Costos (log10 de Cristales), Forma, Nodos

### Community 175 - "cuadro"
Cohesion: 0.10
Nodes (31): conFoto(), confirmar(), fundir(), cruzar(), avisoActivo(), uiMs(), accion(), abandonarDefectoYa() (+23 more)

### Community 176 - "Logros que son progresión (todas las capas)"
Cohesion: 0.40
Nodes (5): Guías y ayuda, Logros que son progresión (todas las capas), Los 18 logros de la Capa 4 (2026-12-24, beta), Reglas, Tipos de recompensa

### Community 177 - "Estilo: visual, sonido, accesibilidad y textos"
Cohesion: 0.40
Nodes (5): Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 178 - "lupaA"
Cohesion: 0.40
Nodes (4): lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 186 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 187 - "Ayuda.svelte"
Cohesion: 0.12
Nodes (21): Distribución, Guías, a, anillo, caja, cerrar(), clave, poner() (+13 more)

### Community 190 - "estrella.ts"
Cohesion: 0.06
Nodes (49): nube, irA(), nucleo, bien, foto, GEOMETRIAS, H, pintar (+41 more)

### Community 196 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 207 - "MotorBifurcaciones.svelte"
Cohesion: 0.27
Nodes (9): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), cambiarLado(), costoCambio(), puedeCambiarLado(), costo, lado(), s (+1 more)

## Knowledge Gaps
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `pantallas/Vacio.svelte`, `guardado.ts`, `capa2/defectos.ts`, `logros.ts`, `CFG4`, `resumen.ts`, `Automatizacion.svelte`, `estratosLienzo.ts`, `App.svelte`, `Debug.svelte`, `svelte`, `historial.ts`, `Planetas.svelte`, `strings/index.ts`, `grillas.ts`, `Opciones.svelte`, `capa3/fuego.ts`, `bot4.ts`, `confiabilidad.test.ts`, `tope.test.ts`, `juego.test.ts`, `motorFuego.ts`, `package.json`, `estadoInicial`, `HitosFundicion.svelte`, `ref_node_child_process`, `mantener.test.ts`, `capa4/vacio.ts`, `ComoFunciona.svelte`, `relicario.ts`, `botones_capa.test.ts`, `rafaga.test.ts`, `seleccion.test.ts`, `Expansion.svelte`, `PopComunidad.svelte`, `formato`, `recompensas.test.ts`, `bot3.ts`, `Criticalidad.svelte`, `sectores.ts`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.039738195418419824 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `capa3/fuego.ts` to `sim_capa3.py`, `capa2/defectos.ts`, `Escalado e Ignición`, `ComoFunciona.svelte`, `formato`, `recompensas.test.ts`, `bot3.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `pantallas/Vacio.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.04118050789293068 - nodes in this community are weakly interconnected._
- **Why does `soft_cristales()` connect `sim_capa3.py` to `capa3/fuego.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._