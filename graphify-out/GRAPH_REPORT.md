# Graph Report - Avalancha  (2026-12-24)

## Corpus Check
- 420 files · ~460,181 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 4477 nodes · 12678 edges · 181 communities (169 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 428 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f3504f84`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sim_capa4.py
- capa4_sistemas.test.ts
- PopComunidad.svelte
- desglose.ts
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- Defectos.svelte
- pila.worker.ts
- guardado.ts
- juego.svelte.ts
- ayudas.svelte.ts
- Red.svelte
- Instalar.svelte
- Elementos.svelte
- recompensas.test.ts
- capa3/fuego.ts
- PilaVisual
- abrirLlenos
- play
- pantallas/Colapso.svelte
- capturas-2.0.mjs
- clips.ts
- Automatizacion.svelte
- miniPilas.ts
- formulas.ts
- Prompts 2 a 11
- Escarcha.svelte
- EstratosLienzo
- Estrella
- Logros.svelte
- estratosLienzo.ts
- La Red de fuego
- Estadisticas.svelte
- capa4/nucleo.ts
- Fuego
- Tabla.svelte
- escarcha_reliquias.test.ts
- esBeta
- Planetas.svelte
- Lienzo
- defectos_cargas.test.ts
- Pila.svelte
- json
- Capa 2 · Bucle, producción y balance
- Vigia
- tick
- estrella.ts
- Temple.svelte
- Arena
- capa4/planetas.ts
- ComoFunciona.svelte
- Relicario.svelte
- probe.py
- Partida
- Estratos.svelte
- tick.ts
- Nebulosa.svelte
- conRel
- balance_capa3.test.ts
- Ayuda.svelte
- cielo.svelte.ts
- deserializar
- capturas-itch.mjs
- compresion.md
- banda
- lamina/Colapso.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- core/index.ts
- colapso.ts
- package.json
- strings/index.ts
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- Vacio.svelte
- compilerOptions
- State
- capturas-temple.mjs
- medir-destellos.mjs
- redCaras.ts
- Player
- MiniPila.svelte
- iconos.mjs
- capturas-defectos.mjs
- capturas-estratos.mjs
- capturas-motor-ficha.mjs
- capturas-parche.mjs
- calor.test.ts
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Conexiones.svelte
- medir-capa3.mjs
- automat_capas.test.ts
- Vacio.svelte
- RelicarioResumen.svelte
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- Ritmo, balance e implementación
- capturas-visual.mjs
- cursores.mjs
- PaseItch.svelte
- ref_node_child_process
- partida50.mjs
- geometrias_capa4.mjs
- reinicios.ts
- formato
- elegir
- arco
- Pulido · Ritmo nuevo (10–12 h activas)
- capa3/fuego.ts
- pila.worker.ts
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- ayudaCapas.ts
- motor.test.ts
- Temperatura, Motor de Brasas y reparto del calor
- fraccionAngulo
- textos-2.0.py
- medir-estratos.mjs
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- linea_base.test.ts
- Índice de la documentación
- Jugador
- Jugador
- seleccion.test.ts
- limite.ts
- EstrellaPiel.svelte
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- resumen.ts
- motor_requisito.test.ts
- medir-rendimiento.mjs
- Ritmo, balance e implementación
- desglose.test.ts
- src/main.ts
- Capa 2 · Estratos
- comprobar.sh
- estadisticasAnonimas.ts
- Colaborar en Avalancha
- constelacion.ts
- conexiones.ts
- Sí
- cristal.ts
- ayuda
- MotorTemple.svelte
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- INDICE.md
- Beta.svelte
- README.md
- Histograma.svelte
- capa4_planetas.test.ts
- miniPila
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- ref_estratos.py
- MotorBifurcaciones.svelte
- Cómo quedó (fase 7, beta)
- Pila
- mover1
- Capa 1 · La pila (física y pila visual)
- leerLog10
- exportar
- Pulido · Calor de la pila, dos temperaturas y Temple
- Arquitectura: mapa, deuda y objetivo
- Estilo: visual, sonido, accesibilidad y textos
- caraReliquia
- App.svelte
- INDICE.md
- pielCielo
- nombrePiel

## God Nodes (most connected - your core abstractions)
1. `State` - 115 edges
2. `estadoInicial()` - 112 edges
3. `tick()` - 92 edges
4. `deserializar()` - 90 edges
5. `vitest` - 85 edges
6. `break_infinity.js` - 81 edges
7. `formato()` - 71 edges
8. `jugar2()` - 71 edges
9. `txt` - 64 edges
10. `formatoMult()` - 61 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Cómo está hecho (prompt 5, beta)` --references--> `fundir_nucleo()`  [INFERRED]
  docs/capa4/tabla_periodica.md → balance/sim_capa4.py
- `Pase de partida (itch.io → GitHub Pages, Safari → app instalada)` --references--> `leerCodigo()`  [INFERRED]
  docs/general/guardado.md → src/guardado/pase.ts
- `Fase 11 (auditoría)` --references--> `densidadFuego()`  [INFERRED]
  docs/capa3/temperatura_motor.md → src/capas/capa3/fuego.ts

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

## Communities (181 total, 12 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.05
Nodes (42): ablandar(), acomodar(), bot_vacio(), brasas(), brasas_eco(), buy_casc(), buy_mut(), cargar() (+34 more)

### Community 1 - "capa4_sistemas.test.ts"
Cohesion: 0.20
Nodes (13): comprarEstelar(), costoEstelar(), elegirTipo(), estelarProximamente(), hayEstelar(), puedeComprarEstelar(), tieneEstelar(), MEJORAS_NEBULOSA (+5 more)

### Community 2 - "PopComunidad.svelte"
Cohesion: 0.24
Nodes (14): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+6 more)

### Community 3 - "desglose.ts"
Cohesion: 0.20
Nodes (32): cascadaC(), caudal(), multAnillos(), multCascada(), multColor(), mutEf(), partesV(), valor() (+24 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (54): a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos, brasasOrbita (+46 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (46): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+38 more)

### Community 7 - "Defectos.svelte"
Cohesion: 0.10
Nodes (25): volverCon(), cfgRq(), COLOR, conCargas, conGrupo2, entrar(), foco, nf (+17 more)

### Community 8 - "pila.worker.ts"
Cohesion: 0.13
Nodes (12): adentro, bin, fotos, granos, pila, radio, TAMANOS, CENTRO (+4 more)

### Community 9 - "guardado.ts"
Cohesion: 0.13
Nodes (18): CLAVE, CODIGO_BETA, COPIA_CADA_MS, COPIA_CAPA4, COPIAS, dec(), mismaForma(), MODELO (+10 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.04
Nodes (51): Cómo quedó en el juego, colapso(), MarcaBeta, log10E(), registrar(), instantanea(), Aviso, avisoActivo() (+43 more)

### Community 11 - "ayudas.svelte.ts"
Cohesion: 0.12
Nodes (34): Las liberaciones (se abren en momentos distintos), ultimaCompresion(), umbralLog10(), anillos(), densidad(), cuadro(), efecto(), tipAporte() (+26 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (58): ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, arrastro, bajoHielo(), bifurca, caja (+50 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.06
Nodes (41): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), enApp() (+33 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (57): proximamente(), acercar(), anchoTira, arrastrar(), arrastro, comprar(), da, dedos (+49 more)

### Community 15 - "recompensas.test.ts"
Cohesion: 0.11
Nodes (17): umbralDe(), anillo(), c(), costoRedLog10(), costoHorno(), costoHornoLog10(), lechoInfinito(), mejorarHorno() (+9 more)

### Community 16 - "capa3/fuego.ts"
Cohesion: 0.04
Nodes (104): Cómo quedó el Escalado (fase 9, solo en la beta), En el código (fase 5, solo en la beta), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), Fase 9 (beta), enfriandoEf() (+96 more)

### Community 17 - "PilaVisual"
Cohesion: 0.08
Nodes (3): Respuesta, PilaVisual, C

### Community 18 - "abrirLlenos"
Cohesion: 0.18
Nodes (11): Cómo quedó la Ignición (fase 10, solo en la beta), Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3), Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera (+3 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (15): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog() (+7 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.06
Nodes (38): A, abierta, alto, ANCHO, brillo, da(), exponente(), ficha (+30 more)

### Community 21 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 22 - "clips.ts"
Cohesion: 0.06
Nodes (34): en, es, MecTxt, N, NodoTxt, BRILLO, canvas1080(), cierre() (+26 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (12): activa, CANTIDADES, COLOR, columnas, HITO_DE, orden, pestanas, POR_MEMORIA (+4 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.09
Nodes (31): ALTO, ANCHO, anillos(), azar(), cache, celdasLlena(), circulo(), cola (+23 more)

### Community 25 - "formulas.ts"
Cohesion: 0.07
Nodes (57): Cómo quedó (fase 6, beta), Capa 2 (Fuego, en beta), vitest, MUTACIONES, cascadaEf(), costoCascada(), costoCaudal(), costoColor() (+49 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.06
Nodes (36): brilloEscarcha(), alcance, CELDAS, crece(), D, efectoCompra(), efectoEn(), enPolvo (+28 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.18
Nodes (5): Banda, banda(), EstratosLienzo, caja(), HIELO_PIEL()

### Community 30 - "Logros.svelte"
Cohesion: 0.03
Nodes (91): ANILLO3, ESCENAS, paletaBase(), COLORES_DALTONISMO, EFECTOS, FONDOS, PALETAS, REDES (+83 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.09
Nodes (27): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+19 more)

### Community 32 - "La Red de fuego"
Cohesion: 0.50
Nodes (4): Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.07
Nodes (29): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+21 more)

### Community 34 - "capa4/nucleo.ts"
Cohesion: 0.24
Nodes (18): compresionNucleo(), tNucleo(), avanzarNucleo(), comprarElemento(), costoElemento(), elementoListo(), faltaFusion(), fusionando() (+10 more)

### Community 35 - "Fuego"
Cohesion: 0.05
Nodes (5): bonos(), Bonos, por(), Fuego, Fuego

### Community 36 - "Tabla.svelte"
Cohesion: 0.10
Nodes (24): e, ELEMENTOS, foto, fuertes, gris(), grupo(), LLAMA, nh (+16 more)

### Community 37 - "escarcha_reliquias.test.ts"
Cohesion: 0.18
Nodes (7): MEJORAS_ESCARCHA, caliente(), conFuego(), desde(), i0, MARCA, Ref

### Community 38 - "esBeta"
Cohesion: 0.09
Nodes (26): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Los 7 principios, Pulido de la Capa 3 · Principios (+18 more)

### Community 39 - "Planetas.svelte"
Cohesion: 0.03
Nodes (41): alcance, alineacion(), w(), alto, ang, arrastra, arrastrar(), bajar() (+33 more)

### Community 40 - "Lienzo"
Cohesion: 0.08
Nodes (4): Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), Lienzo

### Community 41 - "defectos_cargas.test.ts"
Cohesion: 0.05
Nodes (63): En el juego (fase 8, 2026-11-26, solo en la beta), energiaPorGrano(), abierto(), baseAnillo(), cargaActual(), cargaHecha(), CARGAS, cargas1() (+55 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.04
Nodes (57): bajar(), cajaAlto, cajaAncho, colorLluvia, comp, dedos, dibujarMarco(), distancia() (+49 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (29): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+21 more)

### Community 44 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 45 - "Vigia"
Cohesion: 0.08
Nodes (17): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos (+9 more)

### Community 46 - "tick"
Cohesion: 0.14
Nodes (29): Progreso fuera de línea (las dos capas), congelada(), enInfinito(), INFINITO, infinitoRoto(), produccion(), blando(), cerrarInfinito() (+21 more)

### Community 47 - "estrella.ts"
Cohesion: 0.11
Nodes (26): pintar, noSeEscribio, preguntar, tabla, BRILLO, CALOR, lineal(), luz() (+18 more)

### Community 48 - "Temple.svelte"
Cohesion: 0.12
Nodes (9): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+1 more)

### Community 49 - "Arena"
Cohesion: 0.07
Nodes (9): addlog(), Arena, costo_arena(), quad(), sublog(), Arena, costo(), efectivo() (+1 more)

### Community 50 - "capa4/planetas.ts"
Cohesion: 0.15
Nodes (29): nivelEngarzado(), tiposReliquia(), polvo(), acomodarOrbitas(), anotarReliquias(), avanzarPlanetas(), conRadio(), elegirGemelo() (+21 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.09
Nodes (21): ACENTO, actual, avalanchas, caja, capa, costoAnillo(), capaElegida, capas (+13 more)

### Community 52 - "Relicario.svelte"
Cohesion: 0.08
Nodes (25): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+17 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "Partida"
Cohesion: 0.15
Nodes (20): Puerta de la beta (fase 1B), Almacen, codigoValido(), COPIA_ANTES_BETA, entrarBeta(), hashCodigo(), leerAntesDeBeta(), normalizarCodigo() (+12 more)

### Community 55 - "Estratos.svelte"
Cohesion: 0.07
Nodes (33): abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel(), conPieza() (+25 more)

### Community 56 - "tick.ts"
Cohesion: 0.05
Nodes (94): Cómo quedó (fase 1A, para todos, sin la marca de beta), POR_MEMORIA, CFG1, Config1, Curva, MutId, precioLog10(), CFG2 (+86 more)

### Community 57 - "Nebulosa.svelte"
Cohesion: 0.18
Nodes (19): CompraNebulosa, comprarNebulosa(), costoNebulosaLog10(), crecerNebulosa(), esPieza(), hayNebulosa(), hayTelescopio(), nebulosaProximamente() (+11 more)

### Community 58 - "conRel"
Cohesion: 0.16
Nodes (15): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Inventario, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), disolverSel() (+7 more)

### Community 59 - "balance_capa3.test.ts"
Cohesion: 0.06
Nodes (65): Pulido · Las Brasas, de nuevo, Cómo quedó (fase 3, beta), 2026-11-30, Estado (2026-12-24), comprimir(), puedeComprimir(), cicloCargas(), metaLog10() (+57 more)

### Community 60 - "Ayuda.svelte"
Cohesion: 0.12
Nodes (22): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Guías, Momentos, Navegación, a, anillo (+14 more)

### Community 61 - "cielo.svelte.ts"
Cohesion: 0.17
Nodes (26): aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro(), DRAPER (+18 more)

### Community 62 - "deserializar"
Cohesion: 0.10
Nodes (17): logrosConPremio(), contadores(), COPIA_TOPE, deserializar(), leerCopias(), leerMarca(), positivo(), serializar() (+9 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "compresion.md"
Cohesion: 0.11
Nodes (13): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales, Balance (2026-11-25), Capa 2 · Escarcha, Pantalla (+5 more)

### Community 65 - "banda"
Cohesion: 0.22
Nodes (4): armarMuro(), capacidad(), Embudo, esPoro()

### Community 66 - "lamina/Colapso.svelte"
Cohesion: 0.11
Nodes (18): A, EJ, foto, g(), gana, H, largo(), MARCAS (+10 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "core/index.ts"
Cohesion: 0.03
Nodes (74): Automatización (de todo el juego), Panel, Qué se desbloquea, Hecho (2026-11-30, rama `julian/hitos-fundicion`), break_infinity.js, autoActivo(), autoDisponible(), encenderTodo() (+66 more)

### Community 70 - "colapso.ts"
Cohesion: 0.15
Nodes (22): ignicion(), colapsar(), colapsoAutoListo(), entrarCapa4(), masaAlColapsar(), masaColapso(), proximoColapso(), puedeColapsar() (+14 more)

### Community 71 - "package.json"
Cohesion: 0.08
Nodes (28): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+20 more)

### Community 72 - "strings/index.ts"
Cohesion: 0.04
Nodes (59): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), svelte, HITOS_HECHOS, desde, f, ganados, lista, p (+51 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.06
Nodes (24): playwright-core, abrir(), errores, espera(), [modo, url, dirPartidas, out], PANTALLAS, errores, tomas (+16 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "Vacio.svelte"
Cohesion: 0.12
Nodes (10): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, alCuerpo(), { T, titulo, tabla, si, no, aceptar, cerrar, error = '' } (+2 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 78 - "State"
Cohesion: 0.11
Nodes (17): Canal, CANALES, CFG4, Config4, Empuje, MejoraNebulosa, NodoEstelar, PiezaTelescopio (+9 more)

### Community 79 - "capturas-temple.mjs"
Cohesion: 0.18
Nodes (12): cdp(), edge, errores, ev(), foto(), fps(), pend, perfil (+4 more)

### Community 80 - "medir-destellos.mjs"
Cohesion: 0.15
Nodes (12): cdp(), cuadros, edge, errores, ESCENARIOS, ev(), pend, perfil (+4 more)

### Community 81 - "redCaras.ts"
Cohesion: 0.23
Nodes (15): brasas, lineas, ramas, vecinos(), cache, cara(), EMBLEMA, fuera() (+7 more)

### Community 83 - "MiniPila.svelte"
Cohesion: 0.19
Nodes (15): COLOR_CSS, activas, caidos, clic(), cola, derrumbar(), derrumbes, encolar() (+7 more)

### Community 84 - "iconos.mjs"
Cohesion: 0.29
Nodes (6): cdp(), edge, ev(), ICONOS, pend, ws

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

### Community 89 - "calor.test.ts"
Cohesion: 0.11
Nodes (19): brasasEsquirlaFuego(), COMPRAS_ESQUIRLAS, MEJORAS_HORNO, sinCompras(), tVieja(), campoInvalido(), Plano, deDec() (+11 more)

### Community 90 - "mantener.test.ts"
Cohesion: 0.11
Nodes (18): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta(), DOBLE_MS (+10 more)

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
Cohesion: 0.17
Nodes (14): enCielo(), lugarPiel(), chip(), Destino, dice, Enlace, lados, lugar() (+6 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "automat_capas.test.ts"
Cohesion: 0.11
Nodes (13): COMPRAS_AUTO, EN_ORDEN, GrupoAuto, GRUPOS_AUTO, gruposVisibles(), tiene(), ve(), tieneAuto() (+5 more)

### Community 98 - "Vacio.svelte"
Cohesion: 0.12
Nodes (15): nucleo, bien, foto, GEOMETRIAS, H, pintar, R, { T, salir } (+7 more)

### Community 99 - "RelicarioResumen.svelte"
Cohesion: 0.08
Nodes (24): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+16 more)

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
Cohesion: 0.10
Nodes (17): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+9 more)

### Community 106 - "PaseItch.svelte"
Cohesion: 0.10
Nodes (27): importar(), aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv() (+19 more)

### Community 107 - "ref_node_child_process"
Cohesion: 0.09
Nodes (19): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+11 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (6): correr(), DIAG, GEO, hex(), RECTOS, xy()

### Community 110 - "reinicios.ts"
Cohesion: 0.24
Nodes (11): Capa, CAPAS, Clave, NUCLEO, Clave, conservadas(), permanentes(), Prestigio (+3 more)

### Community 111 - "formato"
Cohesion: 0.10
Nodes (30): Moneda, Via, corre(), cuanto(), monedas, mueve, ritmo(), s (+22 more)

### Community 112 - "elegir"
Cohesion: 0.20
Nodes (19): Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), Pulido · Limpieza, pulirSel(), tomar(), tomar(), devolverPulido(), elegir() (+11 more)

### Community 113 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 114 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 115 - "capa3/fuego.ts"
Cohesion: 0.20
Nodes (19): Cómo quedó el Motor (fase 4, beta), abiertos(), desenrollar(), elegirReparto(), etapaMotor(), moverBorde(), partes(), ponerBorde() (+11 more)

### Community 116 - "pila.worker.ts"
Cohesion: 0.18
Nodes (10): Grilla, GRILLA_INICIAL, GrillaId, grillaPorId(), GRILLAS, cargar(), fotos, libres (+2 more)

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "sonido.ts"
Cohesion: 0.15
Nodes (31): compra(), comprar(), encenderEstelar(), pulso(), abrir(), ACORDES, aplicarVolumen(), arenita() (+23 more)

### Community 120 - "ayudaCapas.ts"
Cohesion: 0.05
Nodes (18): Iconos y paneles, CapaAyuda, d(), e(), Entrada, entrada(), lista(), Mecanica (+10 more)

### Community 121 - "motor.test.ts"
Cohesion: 0.12
Nodes (5): caliente(), conFuego(), MARCA, PILA_RED, vuelta()

### Community 122 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.29
Nodes (7): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 123 - "fraccionAngulo"
Cohesion: 0.29
Nodes (6): fraccionAngulo(), fraccion(), lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 124 - "textos-2.0.py"
Cohesion: 0.11
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 125 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.20
Nodes (8): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Cómo está hecho (prompt 6, beta), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "linea_base.test.ts"
Cohesion: 0.16
Nodes (8): fnv(), huella(), nodo, ordenar(), PARTIDAS, prestigios(), resumen(), sinCapa4()

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 132 - "seleccion.test.ts"
Cohesion: 0.21
Nodes (5): gota(), LUZ_ESTRATO(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 134 - "EstrellaPiel.svelte"
Cohesion: 0.14
Nodes (14): nube, Foto, pilaPara(), escena(), crearNube(), leerFotos(), tPiel(), foto (+6 more)

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.33
Nodes (5): Dos temperaturas, El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "resumen.ts"
Cohesion: 0.08
Nodes (28): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+20 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.18
Nodes (9): requisitoSector(), Sector, SECTORES, fichaSector(), COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector() (+1 more)

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.19
Nodes (9): cdp(), edge, errores, espera(), ev(), medir(), [modo, origen, archivo, out = '.', ahorro = 'normal'], pend (+1 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.18
Nodes (9): Lo que da el simulador (2026-12-24), Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas), Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior) (+1 more)

### Community 142 - "desglose.test.ts"
Cohesion: 0.28
Nodes (7): empuje(), factorCaudal(), gammaEstrato(), velocidadEstrato(), base, prodLog(), s

### Community 143 - "src/main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 144 - "Capa 2 · Estratos"
Cohesion: 0.33
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "estadisticasAnonimas.ts"
Cohesion: 0.18
Nodes (13): finCapa2(), DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, { onclick }, activas() (+5 more)

### Community 148 - "constelacion.ts"
Cohesion: 0.29
Nodes (5): Astro, CLASES, CONSTELACION, ESTRELLA, [RA0, D0]

### Community 149 - "conexiones.ts"
Cohesion: 0.13
Nodes (9): aporteReliquias(), ARENA, calorArena(), conexiones(), HORNO, MOTOR, sector(), t() (+1 more)

### Community 150 - "Sí"
Cohesion: 0.10
Nodes (18): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`) (+10 more)

### Community 152 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 153 - "MotorTemple.svelte"
Cohesion: 0.15
Nodes (7): proximoUmbralTemple(), hayTermo, prox, s, T, termo, th

### Community 156 - "INDICE.md"
Cohesion: 0.09
Nodes (14): Escarcha eterna (Frío con fuego), Fase 11 (auditoría), Cómo quedó (fase 3, solo en la beta), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Implementado (fase 8, 2026-12-01), Pulido · Defectos con giro (+6 more)

### Community 157 - "Beta.svelte"
Cohesion: 0.14
Nodes (10): BETA_ABIERTA, abierta, alCuerpo(), codigo, mal, noSeEscribio, valido, enTope() (+2 more)

### Community 159 - "Histograma.svelte"
Cohesion: 0.13
Nodes (15): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), MAX_CORRIDAS, muestraAvalancha(), num(), nums() (+7 more)

### Community 160 - "capa4_planetas.test.ts"
Cohesion: 0.14
Nodes (3): guardar(), i0, piezas

### Community 161 - "miniPila"
Cohesion: 0.60
Nodes (3): miniPila(), quieta(), salir()

### Community 162 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 163 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.40
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 164 - "ref_estratos.py"
Cohesion: 0.38
Nodes (4): caso(), cortar(), Fin, P_s0()

### Community 165 - "MotorBifurcaciones.svelte"
Cohesion: 0.18
Nodes (16): Cómo se abren, En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo, lado(), cambiarLado(), costoCambio(), esBifurcacion() (+8 more)

### Community 166 - "Cómo quedó (fase 7, beta)"
Cohesion: 0.62
Nodes (7): Cómo quedó (fase 7, beta), casilleros(), encenderFuego(), ordenarDeFuego(), relicarioFuego(), reliquiasDeFuego(), reliquiasPorTiempo()

### Community 168 - "Pila"
Cohesion: 0.43
Nodes (3): Pila, pilaDe(), calcular()

### Community 169 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 170 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.40
Nodes (4): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual

### Community 171 - "leerLog10"
Cohesion: 0.40
Nodes (4): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), leerLog10()

### Community 172 - "exportar"
Cohesion: 0.47
Nodes (6): exportar(), copiarPartida(), entrarALaBeta(), partidaActual(), alExportar(), alReportar()

### Community 173 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.50
Nodes (4): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple

### Community 174 - "Arquitectura: mapa, deuda y objetivo"
Cohesion: 0.40
Nodes (5): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo

### Community 175 - "Estilo: visual, sonido, accesibilidad y textos"
Cohesion: 0.40
Nodes (5): Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 177 - "App.svelte"
Cohesion: 0.05
Nodes (37): abierta(), automatica(), cerrada, claveAuto(), enTienda, filas, items, Modo (+29 more)

### Community 178 - "INDICE.md"
Cohesion: 0.11
Nodes (10): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Antes de empezar: migración de partidas, Espacio-tiempo (mitad de la capa), Logros que son progresión (todas las capas), Reglas, Tipos de recompensa, Cómo está hecho (prompt 7, beta) (+2 more)

### Community 180 - "nombrePiel"
Cohesion: 0.67
Nodes (3): sector(), conPiel(), nombrePiel()

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `formulas.ts` to `capa4_sistemas.test.ts`, `PopComunidad.svelte`, `pila.worker.ts`, `guardado.ts`, `Elementos.svelte`, `recompensas.test.ts`, `capa3/fuego.ts`, `Logros.svelte`, `estratosLienzo.ts`, `capa4/nucleo.ts`, `escarcha_reliquias.test.ts`, `defectos_cargas.test.ts`, `Pila.svelte`, `tick`, `Partida`, `tick.ts`, `balance_capa3.test.ts`, `cielo.svelte.ts`, `deserializar`, `core/index.ts`, `package.json`, `motorFuego.ts`, `State`, `calor.test.ts`, `mantener.test.ts`, `automat_capas.test.ts`, `PaseItch.svelte`, `ref_node_child_process`, `reinicios.ts`, `formato`, `pila.worker.ts`, `rafaga.test.ts`, `ayudaCapas.ts`, `motor.test.ts`, `botones_capa.test.ts`, `linea_base.test.ts`, `seleccion.test.ts`, `limite.ts`, `EstrellaPiel.svelte`, `motor_requisito.test.ts`, `desglose.test.ts`, `Beta.svelte`, `capa4_planetas.test.ts`, `leerLog10`, `App.svelte`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05115089514066496 - nodes in this community are weakly interconnected._
- **Why does `break_infinity.js` connect `core/index.ts` to `capa4_sistemas.test.ts`, `Defectos.svelte`, `guardado.ts`, `ayudas.svelte.ts`, `recompensas.test.ts`, `capa3/fuego.ts`, `pantallas/Colapso.svelte`, `clips.ts`, `Automatizacion.svelte`, `formulas.ts`, `Escarcha.svelte`, `Logros.svelte`, `Estadisticas.svelte`, `capa4/nucleo.ts`, `escarcha_reliquias.test.ts`, `defectos_cargas.test.ts`, `tick`, `estrella.ts`, `ComoFunciona.svelte`, `Estratos.svelte`, `tick.ts`, `Nebulosa.svelte`, `deserializar`, `package.json`, `State`, `calor.test.ts`, `mantener.test.ts`, `PaseItch.svelte`, `formato`, `motor.test.ts`, `linea_base.test.ts`, `conexiones.ts`, `App.svelte`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `Avalancha — Guía Capa 4` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `capa3/fuego.ts` to `sim_capa3.py`, `abrirLlenos`, `tick`, `balance_capa3.test.ts`, `formato`, `desglose.test.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._