# Graph Report - Avalancha  (2026-12-24)

## Corpus Check
- 415 files · ~449,632 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .bin 1)

## Summary
- 4186 nodes · 12209 edges · 172 communities (158 shown, 14 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 412 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d2f03625`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sim_capa4.py
- capa4.test.ts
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
- Estratos.svelte
- PilaVisual
- hitos.ts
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
- bifurcaciones.test.ts
- Estadisticas.svelte
- capa4/nucleo.ts
- Fuego
- Tabla.svelte
- escarcha_reliquias.test.ts
- Progreso
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- Lienzo
- capa2/defectos.ts
- Pila.svelte
- json
- Capa 2 · Bucle, producción y balance
- ayuda.test.ts
- state.ts
- estrella.ts
- motorPagina.ts
- sim_capa2.py
- historial.ts
- ComoFunciona.svelte
- Relicario.svelte
- probe.py
- Partida
- capa3/fuego.ts
- tick
- capa4_sistemas.test.ts
- Capa 2 · Relicario de Cristal
- relicario.ts
- Ayuda.svelte
- cielo.svelte.ts
- red.ts
- capturas-itch.mjs
- INDICE.md
- banda
- lamina/Colapso.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- core/index.ts
- bot.ts
- package.json
- strings/index.ts
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- Vacio.svelte
- compilerOptions
- capa4_sim.test.ts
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
- colapso.ts
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Conexiones.svelte
- medir-capa3.mjs
- Arena
- Debug.svelte
- pilaVisual.ts
- Capa 1 · Economía (fórmulas y balance)
- capturas-celular.mjs
- capturas-fundir.mjs
- Ritmo, balance e implementación
- capturas-visual.mjs
- cursores.mjs
- pase.test.ts
- capturas-ios-app.mjs
- partida50.mjs
- geometrias_capa4.mjs
- estadoInicial
- formato
- apretarNodo
- arco
- Pulido · Ritmo nuevo (10–12 h activas)
- capa3/fuego.ts
- pila.worker.ts
- rafaga.test.ts
- Avalancha — novedades
- sonido.ts
- ayudaCapas.ts
- Vigia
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
- Capa 1 · Interfaz de la Arena
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- resumen.ts
- motor_requisito.test.ts
- medir-rendimiento.mjs
- Ritmo, balance e implementación
- Capa 2 · Defectos
- src/main.ts
- Capa 2 · Estratos
- comprobar.sh
- Avalancha — instrucciones para Claude Code
- Colaborar en Avalancha
- constelacion.ts
- capa3/fuego.ts
- Sí
- cristal.ts
- rgbT
- pilaPara
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- INDICE.md
- Capa 2 · Red
- README.md
- Estilo: visual, sonido, accesibilidad y textos
- Pulido · El mapa: cómo se entrelaza todo
- crearFuegoGL
- Avalancha — Capa 4: Vacío (diseño)
- Nucleosíntesis: la tabla periódica
- Capa 2 · Escarcha
- Pulido · Bifurcaciones fuego o hielo
- defectos_cargas.md
- punto
- tocarBrasa
- App.svelte
- arquitectura.md

## God Nodes (most connected - your core abstractions)
1. `State` - 118 edges
2. `estadoInicial()` - 114 edges
3. `tick()` - 95 edges
4. `deserializar()` - 88 edges
5. `vitest` - 84 edges
6. `break_infinity.js` - 81 edges
7. `formato()` - 71 edges
8. `jugar2()` - 71 edges
9. `txt` - 63 edges
10. `formatoMult()` - 60 edges

## Surprising Connections (you probably didn't know these)
- `La estrella (`render/estrella.ts`, WebGL2)` --references--> `cuerpoNegro()`  [INFERRED]
  docs/capa4/arte.md → src/capas/capa4/render/color.ts
- `Cómo está hecho (prompt 5, beta)` --references--> `fundir_nucleo()`  [INFERRED]
  docs/capa4/tabla_periodica.md → balance/sim_capa4.py
- `PWA (`public/manifest.webmanifest`)` --references--> `esMovil()`  [INFERRED]
  docs/general/distribucion.md → src/instalar.svelte.ts
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Cómo se abren` --references--> `redConFuego()`  [INFERRED]
  docs/capa3/pulido/bifurcaciones.md → src/capas/capa3/fuego.ts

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

## Communities (172 total, 14 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.05
Nodes (40): ablandar(), acomodar(), bot_vacio(), brasas(), brasas_eco(), buy_casc(), buy_mut(), cargar() (+32 more)

### Community 1 - "capa4.test.ts"
Cohesion: 0.07
Nodes (20): encenderTodo(), ignicion(), entrarCapa4(), logrosConPremio(), AUTOS, COPIA_CAPA4, serializar(), AUTOS_BETA (+12 more)

### Community 2 - "PopComunidad.svelte"
Cohesion: 0.26
Nodes (13): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+5 more)

### Community 3 - "desglose.ts"
Cohesion: 0.13
Nodes (43): cascadaC(), multAnillos(), multCascada(), multColor(), mutEf(), partesV(), valor(), aporteEscarcha() (+35 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.04
Nodes (46): a, ab, ABRE, APERTURA, arrastrando, avisos, brasasOrbita, caja (+38 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (46): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+38 more)

### Community 7 - "Defectos.svelte"
Cohesion: 0.06
Nodes (39): CARGAS, DefectoId, DEFECTOS, volverCon(), cfgRq(), COLOR, conCargas, conGrupo2 (+31 more)

### Community 8 - "pila.worker.ts"
Cohesion: 0.10
Nodes (16): adentro, bin, fotos, granos, pila, radio, TAMANOS, CENTRO (+8 more)

### Community 9 - "guardado.ts"
Cohesion: 0.07
Nodes (42): Versiones y migraciones (refactor-escalable), brasasEsquirlaFuego(), limitarTermostato(), tVieja(), campoInvalido(), cargar(), completar(), contadores() (+34 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.07
Nodes (40): entrar(), MarcaBeta, instantanea(), avisoActivo(), abandonarDefectoYa(), arrancar(), cuadro(), seguir() (+32 more)

### Community 11 - "ayudas.svelte.ts"
Cohesion: 0.15
Nodes (28): anillos(), caudal(), densidad(), cuadro(), efectoCompra(), tipAporte(), tipCompra(), tipRefrigerante() (+20 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (57): aDibujo(), ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, arrastro, bajar(), bifurca (+49 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.05
Nodes (45): Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), enApp(), enIframe, esMovil(), EventoInstalar, instalar (+37 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (49): acercar(), anchoTira, arrastrar(), arrastro, dedos, derecho(), e, elegir() (+41 more)

### Community 15 - "recompensas.test.ts"
Cohesion: 0.07
Nodes (53): Cómo quedó la Ignición (fase 10, solo en la beta), Cómo quedó (fase 1A, para todos, sin la marca de beta), umbralDe(), mantener(), defectosCompletos(), enVidrio(), deshielo(), abrirEstrato() (+45 more)

### Community 16 - "Estratos.svelte"
Cohesion: 0.05
Nodes (65): Implementado (fase 8, 2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), opticaCargas(), lleno(), abierto, abrePieza(), AUTOS_ESTRATOS, canvas (+57 more)

### Community 17 - "PilaVisual"
Cohesion: 0.07
Nodes (3): Dibujo, Respuesta, PilaVisual

### Community 18 - "hitos.ts"
Cohesion: 0.17
Nodes (17): Hecho (2026-11-30, rama `julian/hitos-fundicion`), arranqueHitos(), cristalesHito(), HITOS, HITOS_HECHOS, LISTA_HITOS, proximoHito(), tieneHito() (+9 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (13): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+5 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.06
Nodes (42): A, abierta, alto, ANCHO, brillo, colapsoDe(), da(), DECADAS (+34 more)

### Community 21 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 22 - "clips.ts"
Cohesion: 0.14
Nodes (20): BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer() (+12 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (32): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), MODOS, Hito, Automat, Cantidad, COMPRAS_AUTO (+24 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.07
Nodes (36): ALTO, ANCHO, anillos(), azar(), cache, caraReliquia(), pintar(), circulo() (+28 more)

### Community 25 - "formulas.ts"
Cohesion: 0.06
Nodes (72): Cómo quedó (fase 6, beta), Capa 2 (Fuego, en beta), cascadaEf(), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva() (+64 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.07
Nodes (43): precioLog10(), costoMejoraEscarchaLog10(), escarchaEterna(), esquirlasPorSegundo(), factoresCrecimiento(), faltaRuptura(), MEJORAS_ESCARCHA, alcance (+35 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.14
Nodes (6): Banda, EstratosLienzo, caja(), HIELO_PIEL(), pielCielo(), rgb()

### Community 30 - "Logros.svelte"
Cohesion: 0.03
Nodes (98): ANILLO3, brillo, { lista, ver }, paletaBase(), COLORES_DALTONISMO, EFECTOS, FONDOS, MARCOS (+90 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (26): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+18 more)

### Community 32 - "bifurcaciones.test.ts"
Cohesion: 0.09
Nodes (32): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), Fase 9 (beta), La Red de fuego, lado(), abismoHeladoLog10() (+24 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.05
Nodes (37): ayuda(), down(), focus(), leave(), mostrar(), ocultar(), FUENTES_V, abiertos (+29 more)

### Community 34 - "capa4/nucleo.ts"
Cohesion: 0.20
Nodes (21): compresionNucleo(), tNucleo(), avanzarNucleo(), comprarElemento(), costoElemento(), elementoListo(), faltaFusion(), fusionando() (+13 more)

### Community 36 - "Tabla.svelte"
Cohesion: 0.10
Nodes (24): e, ELEMENTOS, foto, fuertes, grupo(), LLAMA, nh, NOMBRES (+16 more)

### Community 37 - "escarcha_reliquias.test.ts"
Cohesion: 0.10
Nodes (13): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar, crecimientoEscarcha(), redConFuego(), caliente(), conFuego(), desde() (+5 more)

### Community 38 - "Progreso"
Cohesion: 0.15
Nodes (12): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos (+4 more)

### Community 39 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 41 - "capa2/defectos.ts"
Cohesion: 0.08
Nodes (41): En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargaHecha(), cargas1(), cargasAbiertas(), cargasCompletas() (+33 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.05
Nodes (45): bajar(), cajaAlto, cajaAncho, colorLluvia, comp, dedos, dibujarMarco(), distancia() (+37 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (16): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+8 more)

### Community 44 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 45 - "ayuda.test.ts"
Cohesion: 0.10
Nodes (14): POR_MEMORIA, en, es, MecTxt, N, NodoTxt, Entrada, MECANICAS (+6 more)

### Community 46 - "state.ts"
Cohesion: 0.16
Nodes (9): Config1, Curva, MutId, Config2, Defecto, Nodo, AUTOS_BETA, ceros() (+1 more)

### Community 47 - "estrella.ts"
Cohesion: 0.09
Nodes (38): nucleo, pintar, nucleo, noSeEscribio, preguntar, tabla, BRILLO, CALOR (+30 more)

### Community 48 - "motorPagina.ts"
Cohesion: 0.09
Nodes (47): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Pulido · Calor de la pila, dos temperaturas y Temple, En el juego (2026-12-01), Estado (2026-12-24) (+39 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (18): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic() (+10 more)

### Community 50 - "historial.ts"
Cohesion: 0.26
Nodes (12): contarAvalancha(), Corrida, Historial, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha() (+4 more)

### Community 51 - "ComoFunciona.svelte"
Cohesion: 0.09
Nodes (22): entrada(), ACENTO, actual, avalanchas, caja, capa, costoAnillo(), capaElegida (+14 more)

### Community 52 - "Relicario.svelte"
Cohesion: 0.05
Nodes (51): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+43 more)

### Community 53 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 54 - "Partida"
Cohesion: 0.09
Nodes (28): Puerta de la beta (fase 1B), Receta: agregar una capa (Capa N), BETA_ABIERTA, codigoValido(), COPIA_ANTES_BETA, hashCodigo(), leerAntesDeBeta(), normalizarCodigo() (+20 more)

### Community 55 - "capa3/fuego.ts"
Cohesion: 0.10
Nodes (34): Cómo quedó (fase 3, beta), comprarFuego(), comprarRefrigerante(), costoHorno(), costoHornoLog10(), costoRefrigerante(), costoRefrigeranteLog10(), lupaSola() (+26 more)

### Community 56 - "tick"
Cohesion: 0.07
Nodes (68): Progreso fuera de línea (las dos capas), Las liberaciones (se abren en momentos distintos), autoActivo(), comprimir(), puedeComprimir(), ultimaCompresion(), umbralLog10(), MUTACIONES (+60 more)

### Community 57 - "capa4_sistemas.test.ts"
Cohesion: 0.13
Nodes (29): comprarEstelar(), costoEstelar(), elegirTipo(), estelarProximamente(), hayEstelar(), puedeComprarEstelar(), tieneEstelar(), CompraNebulosa (+21 more)

### Community 58 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.40
Nodes (5): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…)

### Community 59 - "relicario.ts"
Cohesion: 0.11
Nodes (44): Fusión, Inventario, Cómo quedó (fase 7, beta), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), disolverSel(), tomar(), tomar() (+36 more)

### Community 60 - "Ayuda.svelte"
Cohesion: 0.11
Nodes (24): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Guías, Momentos, Navegación, a, anillo (+16 more)

### Community 61 - "cielo.svelte.ts"
Cohesion: 0.13
Nodes (32): pintar, gris(), gris, aRgb(), campana(), cie(), colorDeOnda(), cromaticidad() (+24 more)

### Community 62 - "red.ts"
Cohesion: 0.17
Nodes (21): Automatización (de todo el juego), Panel, Qué se desbloquea, autoDisponible(), bajoHielo(), lineas, oculto(), vistas (+13 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "INDICE.md"
Cohesion: 0.13
Nodes (9): Capa 1 · La pila (física y pila visual), Física real que sostiene la economía, Pila visual, Antes de empezar: migración de partidas, Espacio-tiempo (mitad de la capa), Logros que son progresión (todas las capas), Reglas, Tipos de recompensa (+1 more)

### Community 65 - "banda"
Cohesion: 0.20
Nodes (6): Vista: el embudo 2D, armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 66 - "lamina/Colapso.svelte"
Cohesion: 0.10
Nodes (19): A, EJ, foto, g(), gana, H, largo(), MARCAS (+11 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "core/index.ts"
Cohesion: 0.06
Nodes (38): break_infinity.js, vitest, CFG1, INFINITO, CFG2, infinito(), NIVEL_MAX_RED, NODOS (+30 more)

### Community 70 - "bot.ts"
Cohesion: 0.28
Nodes (14): costoMejoraEscarcha(), mejorarEscarcha(), mejorarEscarchaSola(), puedeMejorarEscarcha(), MejoraEstrato, pulirSel(), costoPulido(), costoPulidoLog10() (+6 more)

### Community 71 - "package.json"
Cohesion: 0.08
Nodes (28): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+20 more)

### Community 72 - "strings/index.ts"
Cohesion: 0.04
Nodes (56): Reglas vigentes, svelte, finCapa2(), encenderEstelar(), pulso(), irA(), MARCAS, max (+48 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.29
Nodes (9): ABRE, AMIN, CERRADA, ciclo(), CIERRA, Cuadro, periodo(), vibracion() (+1 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.08
Nodes (16): playwright-core, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], enIgnicion(), fallas, MITAD, REAL (+8 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "Vacio.svelte"
Cohesion: 0.08
Nodes (18): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, bien, foto (+10 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 78 - "capa4_sim.test.ts"
Cohesion: 0.12
Nodes (15): Canal, CANALES, CFG4, Config4, Empuje, MejoraNebulosa, NodoEstelar, PiezaTelescopio (+7 more)

### Community 79 - "capturas-temple.mjs"
Cohesion: 0.18
Nodes (12): cdp(), edge, errores, ev(), foto(), fps(), pend, perfil (+4 more)

### Community 80 - "medir-destellos.mjs"
Cohesion: 0.15
Nodes (12): cdp(), cuadros, edge, errores, ESCENARIOS, ev(), pend, perfil (+4 more)

### Community 81 - "redCaras.ts"
Cohesion: 0.26
Nodes (13): brasas, ramas, cache, cara(), EMBLEMA, fuera(), h(), mezcla() (+5 more)

### Community 82 - "Player"
Cohesion: 0.08
Nodes (5): bonos(), Bonos, por(), Player, Fuego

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

### Community 89 - "colapso.ts"
Cohesion: 0.19
Nodes (19): colapsar(), colapsoAutoListo(), masaAlColapsar(), masaColapso(), proximoColapso(), puedeColapsar(), tReq(), Efecto (+11 more)

### Community 90 - "mantener.test.ts"
Cohesion: 0.15
Nodes (14): 2026-11-30, compraGrande(), DOBLE_MS, espera(), mantener(), cortar(), down(), move() (+6 more)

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
Cohesion: 0.14
Nodes (17): sector(), conPiel(), enCielo(), lugarPiel(), nombrePiel(), chip(), Destino, dice (+9 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "Arena"
Cohesion: 0.19
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 98 - "Debug.svelte"
Cohesion: 0.18
Nodes (9): RITMO_MAX, IDS, finCapa(), formatoMedida, listaDefectos(), listaDefectos2(), n, pedidos (+1 more)

### Community 99 - "pilaVisual.ts"
Cohesion: 0.15
Nodes (13): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, Toma, ALTURA_DE_COLOR (+5 more)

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
Cohesion: 0.07
Nodes (25): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+17 more)

### Community 106 - "pase.test.ts"
Cohesion: 0.09
Nodes (33): Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Almacen, entrarBeta(), copiarAntesDeCapa4(), guardar(), aB64() (+25 more)

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (6): correr(), DIAG, GEO, hex(), RECTOS, xy()

### Community 110 - "estadoInicial"
Cohesion: 0.10
Nodes (27): 1. Mapa, 2. Deuda conocida (por gravedad), 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Capa, CAPAS, Clave (+19 more)

### Community 111 - "formato"
Cohesion: 0.09
Nodes (31): Moneda, Via, corre(), cuanto(), monedas, mueve, ritmo(), s (+23 more)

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
Cohesion: 0.14
Nodes (28): Cómo quedó el Motor (fase 4, beta), Antes del 2026-11-30, abiertos(), desenrollar(), elegirReparto(), etapaMotor(), fraccionAngulo(), moverBorde() (+20 more)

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
Nodes (31): comprar(), encender(), comprarFuegoYa(), abrir(), ACORDES, aplicarVolumen(), arenita(), avalancha() (+23 more)

### Community 120 - "ayudaCapas.ts"
Cohesion: 0.17
Nodes (9): DEFECTOS_11, CapaAyuda, d(), e(), lista(), Mecanica, nombreNodo(), valores() (+1 more)

### Community 121 - "Vigia"
Cohesion: 0.17
Nodes (6): capicua(), monocromo(), num(), transicion(), Vigia, volviste()

### Community 122 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.25
Nodes (9): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), La Temperatura, Temperatura, Motor de Brasas y reparto del calor (+1 more)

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
Cohesion: 0.20
Nodes (8): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Cómo está hecho (prompt 6, beta), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "linea_base.test.ts"
Cohesion: 0.09
Nodes (21): Cuándo y cómo, migrarRelicario(), TIPOS, importar(), leerRelicario(), ent(), foto(), leer() (+13 more)

### Community 129 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (spec de diseño, todo detrás de la beta; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 132 - "seleccion.test.ts"
Cohesion: 0.23
Nodes (5): gota(), LUZ_ESTRATO(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "limite.ts"
Cohesion: 0.36
Nodes (6): Capa 1 · Compresión e Infinito, Compresión, Infinito, crearAtenuador(), crearLimite(), crearRefresco()

### Community 134 - "Capa 1 · Interfaz de la Arena"
Cohesion: 0.29
Nodes (7): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Revelado progresivo (`revelado` en config), Tienda

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.25
Nodes (7): Cómo quedó en el juego, Dos temperaturas, El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible, colapso()

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "resumen.ts"
Cohesion: 0.06
Nodes (41): alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera, puede (+33 more)

### Community 139 - "motor_requisito.test.ts"
Cohesion: 0.53
Nodes (4): COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.19
Nodes (9): cdp(), edge, errores, espera(), ev(), medir(), [modo, origen, archivo, out = '.', ahorro = 'normal'], pend (+1 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.18
Nodes (9): Lo que da el simulador (2026-12-24), Plan de implementación, Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (15–20 h activas), Cómo se juega, El Vacío y π, Las geometrías (lineales, cada una mejor que la anterior) (+1 more)

### Community 142 - "Capa 2 · Defectos"
Cohesion: 0.40
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 143 - "src/main.ts"
Cohesion: 0.26
Nodes (8): escucharInstalacion(), anotar(), errores, escucharErrores(), actualizar(), revisar(), version, vigilarVersion()

### Community 144 - "Capa 2 · Estratos"
Cohesion: 0.50
Nodes (4): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 148 - "constelacion.ts"
Cohesion: 0.29
Nodes (5): Astro, CLASES, CONSTELACION, ESTRELLA, [RA0, D0]

### Community 149 - "capa3/fuego.ts"
Cohesion: 0.09
Nodes (47): Cómo quedó el Escalado (fase 9, solo en la beta), Cómo quedó (fase 3, solo en la beta), En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, cristalesAlInfinito(), ABRE, brasasAlFundir(), comprarEsquirla() (+39 more)

### Community 150 - "Sí"
Cohesion: 0.10
Nodes (18): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`) (+10 more)

### Community 152 - "rgbT"
Cohesion: 0.67
Nodes (3): colorT(), PALETA, rgbT()

### Community 153 - "pilaPara"
Cohesion: 0.40
Nodes (3): pilaPara(), leerFotos(), datos

### Community 156 - "INDICE.md"
Cohesion: 0.09
Nodes (14): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3), Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio (+6 more)

### Community 157 - "Capa 2 · Red"
Cohesion: 0.40
Nodes (5): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

### Community 159 - "Estilo: visual, sonido, accesibilidad y textos"
Cohesion: 0.40
Nodes (5): Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas, Sonido (`src/ui/sonido.ts`, todo Web Audio, sin archivos)

### Community 160 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 162 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 163 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.40
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 164 - "Capa 2 · Escarcha"
Cohesion: 0.67
Nodes (3): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

### Community 165 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 168 - "punto"
Cohesion: 0.67
Nodes (3): agarrarLupa(), moverLupa(), punto()

### Community 177 - "App.svelte"
Cohesion: 0.08
Nodes (24): tecla(), accion(), alInf, alta, arrastre, comp, conFundir, def (+16 more)

### Community 178 - "arquitectura.md"
Cohesion: 0.17
Nodes (7): Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`)

## Knowledge Gaps
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `capa4.test.ts`, `PopComunidad.svelte`, `desglose.ts`, `Defectos.svelte`, `pila.worker.ts`, `guardado.ts`, `Elementos.svelte`, `recompensas.test.ts`, `Estratos.svelte`, `hitos.ts`, `Automatizacion.svelte`, `formulas.ts`, `Logros.svelte`, `estratosLienzo.ts`, `bifurcaciones.test.ts`, `capa4/nucleo.ts`, `escarcha_reliquias.test.ts`, `capa2/defectos.ts`, `Pila.svelte`, `ayuda.test.ts`, `historial.ts`, `Partida`, `capa3/fuego.ts`, `tick`, `capa4_sistemas.test.ts`, `cielo.svelte.ts`, `package.json`, `strings/index.ts`, `motorFuego.ts`, `capa4_sim.test.ts`, `ref_node_child_process`, `mantener.test.ts`, `pilaVisual.ts`, `pase.test.ts`, `estadoInicial`, `capa3/fuego.ts`, `pila.worker.ts`, `rafaga.test.ts`, `botones_capa.test.ts`, `linea_base.test.ts`, `seleccion.test.ts`, `limite.ts`, `motor_requisito.test.ts`, `capa3/fuego.ts`, `pilaPara`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05314685314685315 - nodes in this community are weakly interconnected._
- **Why does `formato()` connect `formato` to `desglose.ts`, `Motor.svelte`, `Defectos.svelte`, `juego.svelte.ts`, `ayudas.svelte.ts`, `Red.svelte`, `Instalar.svelte`, `Estratos.svelte`, `Automatizacion.svelte`, `formulas.ts`, `Escarcha.svelte`, `Logros.svelte`, `Estadisticas.svelte`, `Pila.svelte`, `ComoFunciona.svelte`, `Relicario.svelte`, `capa4_sistemas.test.ts`, `relicario.ts`, `core/index.ts`, `strings/index.ts`, `capa3/fuego.ts`, `resumen.ts`, `capa3/fuego.ts`, `App.svelte`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `capa4.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07459677419354839 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `capa3/fuego.ts` to `desglose.ts`, `sim_capa3.py`, `recompensas.test.ts`, `Escarcha.svelte`, `motorPagina.ts`, `tick`, `formato`, `INDICE.md`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._