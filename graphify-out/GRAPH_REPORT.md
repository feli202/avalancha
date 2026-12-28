# Graph Report - Avalancha  (2026-12-28)

## Corpus Check
- 488 files · ~554,420 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .bin 5, (none) 3)

## Summary
- 5041 nodes · 15082 edges · 183 communities (166 shown, 17 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 491 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9298115e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sim_capa4.py
- pantallas/Vacio.svelte
- core/index.ts
- ComoFunciona.svelte
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- capa2/defectos.ts
- beta.test.ts
- renumerar.py
- juego.svelte.ts
- Logros.svelte
- Red.svelte
- Instalar.svelte
- Elementos.svelte
- Tabla.svelte
- CFG4
- PilaVisual
- capa4_espacio.test.ts
- play
- pantallas/Colapso.svelte
- Entrada.svelte
- clips.ts
- Automatizacion.svelte
- miniPilas.ts
- formulas.ts
- Prompts 2 a 11
- Escarcha.svelte
- EstratosLienzo
- Estrella
- logros.ts
- estratosLienzo.ts
- App.svelte
- Estadisticas.svelte
- Debug.svelte
- Fuego
- guardado.ts
- historial.ts
- hitos_fundicion.test.ts
- Planetas.svelte
- Lienzo
- capa4_logros.test.ts
- Pila.svelte
- json
- sonido.ts
- Player
- ayudaCapas.ts
- La Red de fuego
- grillas.ts
- sim_capa2.py
- capturas-cinematicas.mjs
- Opciones.svelte
- capa3/fuego.ts
- estadisticasAnonimas.ts
- capa1/interfaz.md
- Estratos.svelte
- bot4.ts
- escalado.test.ts
- Relicario.svelte
- Arena
- confiabilidad.test.ts
- cielo.svelte.ts
- RelicarioResumen.svelte
- capturas-itch.mjs
- compresion.md
- banda
- Espacio.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- motor.test.ts
- nivelRed
- package.json
- Debug.svelte
- medir-estratos.mjs
- ref_node_fs
- capturas-defectos-pila.mjs
- balance_capa2.test.ts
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
- State
- tick.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Capas.svelte
- medir-capa3.mjs
- capturas-itch-capa4.mjs
- Nucleosíntesis: la tabla periódica
- apretarNodo
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- mantener.test.ts
- Índice de la documentación
- cursores.mjs
- anillo3.test.ts
- capturas-visual.mjs
- limite.ts
- src/main.ts
- State
- Progreso
- desglose.ts
- capturas-pulido.mjs
- motorPagina.ts
- ayuda
- geometrias_capa4.mjs
- relicarioFuego
- Avalancha — novedades
- medir-destellos-capa4.mjs
- PestanasCapa.svelte
- capturas-ios-app.mjs
- escarcha_reliquias.test.ts
- arquitectura.md
- constelacion.ts
- elegir
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- offline.ts
- Capa 2 · Relicario de Cristal
- rafaga.test.ts
- Jugador
- seleccion.test.ts
- graficos-itch.mjs
- crearEstrella
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- strings/index.ts
- iconos.mjs
- medir-rendimiento.mjs
- Ritmo, balance e implementación
- celdasLlena
- marcos.ts
- comunidad.ts
- comprobar.sh
- Avalancha — instrucciones para Claude Code
- Colaborar en Avalancha
- radioTope
- formato.ts
- Temperatura, Motor de Brasas y reparto del calor
- cristal.ts
- estadoInicial
- conRel
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- recompensas.test.ts
- README.md
- Pulido · Bifurcaciones fuego o hielo
- Pulido · El mapa: cómo se entrelaza todo
- bot3.ts
- Capa 2 · Bucle, producción y balance
- pulido/mapa.md
- capturas-capa2.mjs
- Expansion.svelte
- serializar
- Fundicion.svelte
- Pulido · Ritmo nuevo (10–12 h activas)
- Ritmo, balance e implementación
- Avalancha — Capa 4: Vacío (diseño)
- Ayuda.svelte
- estrella.ts
- espacio_tiempo.md
- planetas.md
- capturas-2.0.mjs
- Sí
- Jugador
- bifurcaciones.test.ts
- .vestir

## God Nodes (most connected - your core abstractions)
1. `State` - 148 edges
2. `estadoInicial()` - 135 edges
3. `tick()` - 119 edges
4. `deserializar()` - 103 edges
5. `vitest` - 98 edges
6. `break_infinity.js` - 93 edges
7. `formato()` - 83 edges
8. `txt` - 74 edges
9. `jugar2()` - 72 edges
10. `formatoMult()` - 71 edges

## Surprising Connections (you probably didn't know these)
- `Cómo está hecho (prompt 5, beta)` --references--> `fundir_nucleo()`  [INFERRED]
  docs/capa4/tabla_periodica.md → balance/sim_capa4.py
- `Debug (solo `import.meta.env.DEV`)` --references--> `rodar()`  [INFERRED]
  docs/capa1/interfaz.md → src/ui/juego.svelte.ts
- `Cómo se ve` --references--> `compraGrande()`  [INFERRED]
  docs/capa2/red.md → src/capas/capa2/red.ts
- `Qué hay hecho` --references--> `esBajo()`  [INFERRED]
  docs/capa4/arte.md → src/capas/capa4/pantallas/Cabecera.svelte
- `Reglas` --references--> `esBeta()`  [INFERRED]
  CLAUDE.md → src/guardado/guardado.ts

## Import Cycles
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/core/gravedad.ts -> src/capas/capa1/formulas.ts`
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 2-file cycle: `src/capas/capa2/estratos.ts -> src/capas/capa3/fuego.ts -> src/capas/capa2/estratos.ts`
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

## Communities (183 total, 17 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.04
Nodes (56): ablandar(), acierto(), acomodar(), avanzar_gigantes(), avanzar_oscura(), bot_anti(), bot_vacio(), brasas() (+48 more)

### Community 1 - "pantallas/Vacio.svelte"
Cohesion: 0.05
Nodes (81): altoLista, altoPanel, altoPi, bajo, comprar(), dentro, e10(), efectoAdentro (+73 more)

### Community 2 - "core/index.ts"
Cohesion: 0.06
Nodes (31): break_infinity.js, vitest, infinito(), fundir(), MEJORAS_HORNO, tick(), i0, andar() (+23 more)

### Community 3 - "ComoFunciona.svelte"
Cohesion: 0.06
Nodes (66): Las liberaciones (se abren en momentos distintos), ultimaCompresion(), umbralLog10(), anillos(), caudal(), densidad(), produccion(), cuadro() (+58 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (86): Sector, frenos(), a, ab, ABRE, agarrarLupa(), anchos, ang() (+78 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (47): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+39 more)

### Community 7 - "capa2/defectos.ts"
Cohesion: 0.06
Nodes (82): En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargaHecha(), CARGAS, cargas1(), cargasAbiertas() (+74 more)

### Community 8 - "beta.test.ts"
Cohesion: 0.09
Nodes (25): Puerta de la beta (fase 1B), Receta: agregar una capa (Capa N), Problemas conocidos, BETA_ABIERTA, codigoValido(), hashCodigo(), normalizarCodigo(), HASHES_BETA (+17 more)

### Community 9 - "renumerar.py"
Cohesion: 0.24
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 10 - "juego.svelte.ts"
Cohesion: 0.04
Nodes (69): Revelado progresivo (`revelado` en config), Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), conFoto(), reliquiasDelInfinito(), reliquiasPorInfinito(), tiposReliquia() (+61 more)

### Community 11 - "Logros.svelte"
Cohesion: 0.07
Nodes (28): brillo, { lista, ver }, paletaBase(), GRANOS, { id }, activa, avisar, conNumero() (+20 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (65): aDibujo(), ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, argEstelar(), arrastro, bajar() (+57 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.04
Nodes (58): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), paseDeHash() (+50 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (54): acercar(), anchoTira, arrastrar(), arrastro, comprar(), dedos, derecho(), e (+46 more)

### Community 15 - "Tabla.svelte"
Cohesion: 0.07
Nodes (44): e, ELEMENTOS, foto, fuertes, gris(), grupo(), LLAMA, nh (+36 more)

### Community 16 - "CFG4"
Cohesion: 0.06
Nodes (49): autoActivo(), apuntar(), avanzarOscura(), conOscura(), mediciones(), MEJORAS_OSCURA, velocidadKepler(), velocidadReal() (+41 more)

### Community 17 - "PilaVisual"
Cohesion: 0.06
Nodes (4): Dibujo, Toma, Respuesta, PilaVisual

### Community 18 - "capa4_espacio.test.ts"
Cohesion: 0.17
Nodes (28): pulso, MejoraEspacio, avanzarEspacio(), costoEspacio(), hayMejoraEspacio(), mejorarEspacio(), puedeEspacio(), topeEspacio() (+20 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (13): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+5 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.06
Nodes (42): A, abierta, alto, altoPie, ANCHO, bajo, brillo, cabeza (+34 more)

### Community 21 - "Entrada.svelte"
Cohesion: 0.33
Nodes (8): meta, paso(), ver, { x }, CONTAR_MS, entre(), esSalto(), log()

### Community 22 - "clips.ts"
Cohesion: 0.15
Nodes (21): BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer() (+13 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (31): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), MODOS, Hito, Automat, Cantidad, COMPRAS_AUTO (+23 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.07
Nodes (38): desdeFoto(), ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar() (+30 more)

### Community 25 - "formulas.ts"
Cohesion: 0.08
Nodes (62): Cómo quedó (fase 6, beta), MutId, cascadaEf(), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva() (+54 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (36): esquirlasPorSegundo(), alcance, CELDAS, crece(), D, efectoEn(), enPolvo, esq() (+28 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.16
Nodes (3): Banda, EstratosLienzo, rgb()

### Community 29 - "Estrella"
Cohesion: 0.07
Nodes (5): estrella(), espacio_nuevo(), estira(), Estrella, materia()

### Community 30 - "logros.ts"
Cohesion: 0.08
Nodes (29): ANILLO3, ESCENAS, revisarLogros(), conIgnicion(), cumple4(), CURSOR_CAPA, CURSORES, desbloqueados() (+21 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (26): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+18 more)

### Community 32 - "App.svelte"
Cohesion: 0.06
Nodes (34): tecla(), todo(), accion(), alInf, alta, arrastre, comp, conCapas (+26 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.07
Nodes (30): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+22 more)

### Community 34 - "Debug.svelte"
Cohesion: 0.10
Nodes (43): colapsar(), colapsoAutoListo(), compresionNucleo(), entrarCapa4(), masaAlColapsar(), masaColapso(), proximoColapso(), puedeColapsar() (+35 more)

### Community 36 - "guardado.ts"
Cohesion: 0.07
Nodes (45): 2. Deuda conocida (por gravedad), brasasEsquirlaFuego(), tVieja(), TIPOS_ESTRELLA, campoInvalido(), contadores(), COPIA_CADA_MS, COPIA_DIA (+37 more)

### Community 37 - "historial.ts"
Cohesion: 0.33
Nodes (9): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), MAX_CORRIDAS, muestraAvalancha(), num(), nums() (+1 more)

### Community 38 - "hitos_fundicion.test.ts"
Cohesion: 0.07
Nodes (22): Automatización (de todo el juego), Panel, Qué se desbloquea, autoDisponible(), encenderTodo(), LISTA_HITOS, AUTOS, autocomprar() (+14 more)

### Community 39 - "Planetas.svelte"
Cohesion: 0.04
Nodes (80): nivelEngarzado(), Planeta, polvo(), alcance, alineacion(), w(), alto, ang (+72 more)

### Community 41 - "capa4_logros.test.ts"
Cohesion: 0.08
Nodes (21): NODOS_FUEGO, AUTOS_BETA, en, es, MecTxt, N, NodoTxt, MECANICAS (+13 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.06
Nodes (38): bajar(), cajaAlto, cajaAncho, cayendo, comp, dedos, distancia(), Efecto (+30 more)

### Community 43 - "json"
Cohesion: 0.04
Nodes (19): curva(), probe(), snapshots(), AS, caliente(), P, PH, A (+11 more)

### Community 44 - "sonido.ts"
Cohesion: 0.17
Nodes (30): abrir(), abrirCine(), ACORDES, aplicarVolumen(), arenita(), avalancha(), azar(), campana() (+22 more)

### Community 45 - "Player"
Cohesion: 0.07
Nodes (5): bonos(), Bonos, por(), Player, Fuego

### Community 46 - "ayudaCapas.ts"
Cohesion: 0.14
Nodes (20): POR_MEMORIA, empuje(), masaGigantes(), ELEMENTOS, canalCon(), fuentesCanal(), masaLog10(), canalExpansion() (+12 more)

### Community 47 - "La Red de fuego"
Cohesion: 0.40
Nodes (5): Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), Fase 9 (beta), La Red de fuego

### Community 48 - "grillas.ts"
Cohesion: 0.04
Nodes (62): adentro, bin, fotos, granos, pila, radio, TAMANOS, U_GEO (+54 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (19): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic() (+11 more)

### Community 50 - "capturas-cinematicas.mjs"
Cohesion: 0.12
Nodes (8): fallas, [out = 'capturas/pulido/f3', n = 'pc'], url, vite, [donde = 'local', modos = 'normal', solo], MODOS, PANTALLAS, REAL

### Community 51 - "Opciones.svelte"
Cohesion: 0.05
Nodes (40): COLORES_DALTONISMO, EFECTOS, FONDOS, PALETAS, REDES, AVISOS, reemplazarPartida(), volverDeLaBeta() (+32 more)

### Community 52 - "capa3/fuego.ts"
Cohesion: 0.08
Nodes (54): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Pulido · Calor de la pila, dos temperaturas y Temple, En el juego (2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta) (+46 more)

### Community 53 - "estadisticasAnonimas.ts"
Cohesion: 0.39
Nodes (7): finCapa2(), activas(), enviar(), eventosNuevos(), franja(), mirar(), sinRastreo()

### Community 54 - "capa1/interfaz.md"
Cohesion: 0.12
Nodes (13): Capa 1 · La pila (física y pila visual), Física real que sostiene la economía, Pila visual, Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación (+5 more)

### Community 55 - "Estratos.svelte"
Cohesion: 0.05
Nodes (61): Implementado (fase 8, 2026-12-01), opticaCargas(), lleno(), abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores (+53 more)

### Community 56 - "bot4.ts"
Cohesion: 0.08
Nodes (50): TipoEstrella, comprarEstelar(), costoEstelar(), elegirTipo(), hayEstelar(), puedeComprarEstelar(), tieneEstelar(), CompraNebulosa (+42 more)

### Community 57 - "escalado.test.ts"
Cohesion: 0.09
Nodes (26): Cómo quedó el Escalado (fase 9, solo en la beta), Cómo quedó la Ignición (fase 10, solo en la beta), Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3), Capa 2 (Fuego, en beta), abrirLlenos() (+18 more)

### Community 58 - "Relicario.svelte"
Cohesion: 0.08
Nodes (25): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+17 more)

### Community 59 - "Arena"
Cohesion: 0.17
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 60 - "confiabilidad.test.ts"
Cohesion: 0.08
Nodes (39): Cómo quedó (fase 1A, para todos, sin la marca de beta), gastado(), toparCristales(), Almacen, entrarBeta(), leerAntesDeBeta(), volverDeBeta(), cargar() (+31 more)

### Community 61 - "cielo.svelte.ts"
Cohesion: 0.08
Nodes (41): MEJORAS_CRITICALIDAD, alto, c, cambiar(), DECADAS, falta, GIGANTE, H (+33 more)

### Community 62 - "RelicarioResumen.svelte"
Cohesion: 0.09
Nodes (22): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+14 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "compresion.md"
Cohesion: 0.09
Nodes (17): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales, Balance (2026-11-25), Capa 2 · Escarcha, Pantalla (+9 more)

### Community 65 - "banda"
Cohesion: 0.20
Nodes (7): Vista: el embudo 2D, armarMuro(), banda(), capacidad(), Embudo, esPoro(), caja()

### Community 66 - "Espacio.svelte"
Cohesion: 0.05
Nodes (44): MEJORAS_ESPACIO, A, EJ, foto, g(), gana, H, largo() (+36 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "motor.test.ts"
Cohesion: 0.14
Nodes (29): Cómo quedó el Motor (fase 4, beta), Antes del 2026-11-30, abiertos(), desenrollar(), elegirReparto(), etapaMotor(), fraccionAngulo(), moverBorde() (+21 more)

### Community 70 - "nivelRed"
Cohesion: 0.25
Nodes (15): 2026-11-30, bajoHielo(), comprar(), oculto(), vistas, abierto(), compraGrande(), comprarRed() (+7 more)

### Community 71 - "package.json"
Cohesion: 0.06
Nodes (31): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+23 more)

### Community 72 - "Debug.svelte"
Cohesion: 0.16
Nodes (10): IDS, capa4Tarde(), finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos (+2 more)

### Community 73 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.03
Nodes (44): playwright-core, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], fallas, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_criticalidad', solo], fallas (+36 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "balance_capa2.test.ts"
Cohesion: 0.10
Nodes (31): comprimir(), puedeComprimir(), MUTACIONES, enInfinito(), ItemId, DEFECTOS, metaAlcanzada(), metaLog10() (+23 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals (+8 more)

### Community 78 - "estadoInicial"
Cohesion: 0.24
Nodes (11): Capa, CAPAS, Clave, NUCLEO, Clave, conservadas(), permanentes(), Prestigio (+3 more)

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
Cohesion: 0.21
Nodes (11): HITOS_HECHOS, proximoHito(), tieneHito(), desde, f, ganados, lista, p (+3 more)

### Community 83 - "MiniPila.svelte"
Cohesion: 0.19
Nodes (15): COLOR_CSS, activas, caidos, clic(), cola, derrumbar(), derrumbes, encolar() (+7 more)

### Community 84 - "ref_node_child_process"
Cohesion: 0.10
Nodes (15): abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS, clips(), cdp(), errores (+7 more)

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

### Community 89 - "State"
Cohesion: 0.06
Nodes (28): CFG1, INFINITO, NIVEL_MAX_RED, NODOS, RECOMPENSAS, State, EN_LOG10, muestra (+20 more)

### Community 90 - "tick.ts"
Cohesion: 0.07
Nodes (70): Config1, Curva, precioLog10(), congelada(), energiaPorGrano(), GRANOS_MAX, infinitoRoto(), mantener() (+62 more)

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

### Community 95 - "Capas.svelte"
Cohesion: 0.06
Nodes (38): sector(), { chico = false }, enf, f, modo(), n2(), puede, s (+30 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "capturas-itch-capa4.mjs"
Cohesion: 0.18
Nodes (14): abrir(), cuadros, [dev = 'http://localhost:5173', prod = 'http://localhost:4173', out = 'marketing/itch/capa4'], dir, errores, espera(), guias, ir() (+6 more)

### Community 98 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 99 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 101 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "mantener.test.ts"
Cohesion: 0.18
Nodes (11): DOBLE_MS, espera(), mantener(), cortar(), down(), move(), paso(), PASO_MIN_MS (+3 more)

### Community 104 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (pública desde la 3.0; los docs que dicen "beta" cuentan cómo se hizo; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "anillo3.test.ts"
Cohesion: 0.26
Nodes (10): pulirSel(), huecos, costoPulido(), equipadas(), pieza(), puedePulir(), pulir(), A3 (+2 more)

### Community 107 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 108 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 109 - "src/main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 110 - "State"
Cohesion: 0.08
Nodes (46): antiarenaSola(), brasasRebobinar(), hayAntiarena(), implosionar(), puedeImplosionar(), puedeRebobinar(), rebobinar(), Canal (+38 more)

### Community 111 - "Progreso"
Cohesion: 0.17
Nodes (11): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Progreso (+3 more)

### Community 112 - "desglose.ts"
Cohesion: 0.16
Nodes (35): cascadaC(), multAnillos(), multCascada(), multColor(), mutEf(), partesV(), valor(), coloresX() (+27 more)

### Community 113 - "capturas-pulido.mjs"
Cohesion: 0.07
Nodes (23): enIgnicion(), fallas, MITAD, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_colapso', solo], abrir(), cola, [donde = 'local', out = 'capturas/pulido/despues', solo = 'pc,celu,chico', filtro = '', locale = 'es-AR'] (+15 more)

### Community 114 - "motorPagina.ts"
Cohesion: 0.11
Nodes (41): Cómo quedó (fase 3, solo en la beta), En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, escarchaEterna(), blando(), cristalesAlInfinito(), cristalesPorSegundo(), enteros() (+33 more)

### Community 115 - "ayuda"
Cohesion: 0.10
Nodes (13): hayTermo, prox, s, T, termo, th, TONOS, ayuda() (+5 more)

### Community 116 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (7): correr(), DIAG, GEO, hex(), radial(), RECTOS, xy()

### Community 117 - "relicarioFuego"
Cohesion: 0.36
Nodes (11): Cómo quedó (fase 7, beta), cerrarInfinito(), casilleros(), encenderFuego(), equiparMejores(), espacios(), fusionAutomatica(), ordenarDeFuego() (+3 more)

### Community 118 - "Avalancha — novedades"
Cohesion: 0.20
Nodes (9): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, 2026-12-28 · versión 3.0: la Capa 4 (+1 more)

### Community 119 - "medir-destellos-capa4.mjs"
Cohesion: 0.33
Nodes (5): ESCENAS, espera(), medir(), pasados, [url = 'http://localhost:5173', solo]

### Community 120 - "PestanasCapa.svelte"
Cohesion: 0.20
Nodes (10): capasAyuda(), CAPAS, capasVisibles(), elegir(), descPartida(), flechas(), PestanaCapa, { pestanas, activa, elegir } (+2 more)

### Community 121 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 122 - "escarcha_reliquias.test.ts"
Cohesion: 0.16
Nodes (10): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar, redConFuego(), caliente(), conFuego(), desde(), i0 (+2 more)

### Community 123 - "arquitectura.md"
Cohesion: 0.22
Nodes (5): 1. Mapa, 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Arquitectura

### Community 124 - "constelacion.ts"
Cohesion: 0.29
Nodes (5): Astro, CLASES, CONSTELACION, ESTRELLA, [RA0, D0]

### Community 125 - "elegir"
Cohesion: 0.21
Nodes (17): Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), Pulido · Limpieza, tomar(), tomar(), acomodar(), devolverPulido(), elegir() (+9 more)

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.20
Nodes (8): Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Cómo está hecho (prompt 6, beta), Los otros 18 (2026-12-25, beta; efectos aprobados por Feli), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "offline.ts"
Cohesion: 0.50
Nodes (7): Progreso fuera de línea (las dos capas), Ausencia, eficienciaFuera(), fueraDeLinea(), fueraDeLineaPasos(), topeHoras(), alIrse

### Community 129 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.29
Nodes (7): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Inventario, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 130 - "rafaga.test.ts"
Cohesion: 0.12
Nodes (16): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Iconos y paneles, Inicio, Ráfaga y toques (pulido final, 2026-12-28), Tienda, energia, enPantalla (+8 more)

### Community 132 - "seleccion.test.ts"
Cohesion: 0.25
Nodes (5): gota(), LUZ_ESTRATO(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "graficos-itch.mjs"
Cohesion: 0.39
Nodes (7): CAPAS, cruda(), cuarteada(), dato(), disco(), letra(), PIEZAS

### Community 134 - "crearEstrella"
Cohesion: 0.11
Nodes (16): Antiarena (Escandio), nuevaPila(), PilaGeo, vacia(), pintar, llena(), pintar, pintar (+8 more)

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.25
Nodes (7): Cómo quedó en el juego, Dos temperaturas, El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible, colapso()

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "strings/index.ts"
Cohesion: 0.05
Nodes (57): svelte, Moneda, Via, irA(), MARCAS, max, s, teq (+49 more)

### Community 139 - "iconos.mjs"
Cohesion: 0.29
Nodes (6): cdp(), edge, ev(), ICONOS, pend, ws

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.08
Nodes (16): TIPOS, [dir, dev = 'http://localhost:5173'], srv, TIPOS, cdp(), edge, errores, espera() (+8 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.10
Nodes (18): Guías y ayuda, Logros que son progresión (todas las capas), Los 18 logros de la Capa 4 (2026-12-24, beta), Reglas, Tipos de recompensa, Antes: con 7 niveles estelares (2026-12-24), Cómo se recalibró (2026-12-25), Lo que dan el simulador y el juego (2026-12-25) (+10 more)

### Community 143 - "marcos.ts"
Cohesion: 0.12
Nodes (19): colorLluvia, dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), RADIO_MIN, conMarco() (+11 more)

### Community 144 - "comunidad.ts"
Cohesion: 0.32
Nodes (6): DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, { onclick }

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 149 - "formato.ts"
Cohesion: 0.10
Nodes (21): BANDA, binario(), cientifica(), CUADROS, dec(), exponente(), grupo(), hablado() (+13 more)

### Community 150 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.25
Nodes (9): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), La Temperatura, Temperatura, Motor de Brasas y reparto del calor (+1 more)

### Community 152 - "estadoInicial"
Cohesion: 0.09
Nodes (27): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), migrarRelicario(), TIPOS, estadoInicial() (+19 more)

### Community 153 - "conRel"
Cohesion: 0.40
Nodes (6): disolverSel(), engarzarSel(), conRel(), desequipar(), disolver(), equipar()

### Community 156 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.40
Nodes (5): Deshielo, nodo de fuego nuevo, Dónde se ven, Hecho (2026-11-30, rama `julian/hitos-fundicion`), La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 157 - "recompensas.test.ts"
Cohesion: 0.10
Nodes (36): umbralDe(), costoMejoraEscarcha(), costoMejoraEscarchaLog10(), mejorarEscarcha(), mejorarEscarchaSola(), MEJORAS_ESCARCHA, puedeMejorarEscarcha(), abrirEstrato() (+28 more)

### Community 159 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 160 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 161 - "bot3.ts"
Cohesion: 0.09
Nodes (37): Cómo quedó (fase 3, beta), BIFURCACIONES, comprarFuego(), costoHornoLog10(), costoRefrigeranteLog10(), fundicionAutoLista(), fusionInfinito(), ignicion() (+29 more)

### Community 162 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 163 - "pulido/mapa.md"
Cohesion: 0.12
Nodes (12): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Antes de empezar: migración de partidas (+4 more)

### Community 164 - "capturas-capa2.mjs"
Cohesion: 0.09
Nodes (20): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+12 more)

### Community 165 - "Expansion.svelte"
Cohesion: 0.04
Nodes (45): MEJORAS_ANTIARENA, CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, MEJORAS_EXPANSION (+37 more)

### Community 174 - "serializar"
Cohesion: 0.09
Nodes (20): logrosConPremio(), serializar(), ida(), ida(), caminos(), ETAPAS, i0, lleno (+12 more)

### Community 175 - "Fundicion.svelte"
Cohesion: 0.12
Nodes (15): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+7 more)

### Community 184 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 185 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (5): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 186 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 187 - "Ayuda.svelte"
Cohesion: 0.12
Nodes (18): Distribución, Guías, a, anillo, caja, cerrar(), clave, poner() (+10 more)

### Community 190 - "estrella.ts"
Cohesion: 0.06
Nodes (48): duena(), nube, bien, foto, GEOMETRIAS, H, pintar, R (+40 more)

### Community 196 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 197 - "Sí"
Cohesion: 0.09
Nodes (19): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`) (+11 more)

### Community 207 - "bifurcaciones.test.ts"
Cohesion: 0.14
Nodes (23): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), Bifurcacion, cambiarLado(), costoCambio(), densidadHelada(), ecoFrio() (+15 more)

## Knowledge Gaps
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `pantallas/Vacio.svelte`, `Motor.svelte`, `capa2/defectos.ts`, `beta.test.ts`, `Elementos.svelte`, `Tabla.svelte`, `Automatizacion.svelte`, `logros.ts`, `estratosLienzo.ts`, `App.svelte`, `Debug.svelte`, `guardado.ts`, `historial.ts`, `hitos_fundicion.test.ts`, `capa4_logros.test.ts`, `grillas.ts`, `capa3/fuego.ts`, `Estratos.svelte`, `bot4.ts`, `escalado.test.ts`, `confiabilidad.test.ts`, `motor.test.ts`, `package.json`, `balance_capa2.test.ts`, `estadoInicial`, `ref_node_child_process`, `State`, `tick.ts`, `mantener.test.ts`, `anillo3.test.ts`, `limite.ts`, `State`, `desglose.ts`, `escarcha_reliquias.test.ts`, `botones_capa.test.ts`, `rafaga.test.ts`, `seleccion.test.ts`, `crearEstrella`, `marcos.ts`, `estadoInicial`, `recompensas.test.ts`, `bot3.ts`, `serializar`, `bifurcaciones.test.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.03880317905563347 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `escalado.test.ts` to `ComoFunciona.svelte`, `sim_capa3.py`, `Escarcha.svelte`, `tick.ts`, `motorPagina.ts`, `formato.ts`, `bot3.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `pantallas/Vacio.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.04884004884004884 - nodes in this community are weakly interconnected._
- **Why does `soft_cristales()` connect `sim_capa3.py` to `escalado.test.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._