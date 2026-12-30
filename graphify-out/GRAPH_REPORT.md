# Graph Report - Avalancha  (2026-12-30)

## Corpus Check
- 491 files · ~556,914 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .bin 5, (none) 3)

## Summary
- 5056 nodes · 15117 edges · 177 communities (161 shown, 16 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 491 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5e309bb9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sim_capa4.py
- pantallas/Vacio.svelte
- capa4_espacio.test.ts
- Espacio.svelte
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- capa2/defectos.ts
- clips.ts
- renumerar.py
- juego.svelte.ts
- CFG1
- Red.svelte
- Instalar.svelte
- Elementos.svelte
- quieto
- autoActivo
- PilaVisual
- Capas.svelte
- play
- pantallas/Colapso.svelte
- marcos.ts
- en.ts
- Automatizacion.svelte
- miniPilas.ts
- capa4.test.ts
- Prompts 2 a 11
- Escarcha.svelte
- EstratosLienzo
- Estrella
- Beta.svelte
- estratosLienzo.ts
- App.svelte
- Estadisticas.svelte
- capa4_sim.test.ts
- Fuego
- core/index.ts
- Espacio.svelte
- gl.ts
- Planetas.svelte
- Lienzo
- pilaVisual.ts
- Pila.svelte
- json
- sonido.ts
- Player
- Arena
- ritmo_balance.md
- Estratos.svelte
- sim_capa2.py
- capturas-cinematicas.mjs
- Opciones.svelte
- motorPagina.ts
- arquitectura.md
- lectores/vacio.ts
- banda
- bot4.ts
- Escalado e Ignición
- Relicario.svelte
- grillas.ts
- guardado.ts
- apretarNodo
- RelicarioResumen.svelte
- capturas-itch.mjs
- compresion.md
- banda
- grillas.ts
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- instrumento
- motorFuego.ts
- package.json
- Opciones.svelte
- medir-estratos.mjs
- ref_node_fs
- capturas-defectos-pila.mjs
- geometrias_capa4.mjs
- compilerOptions
- reinicios.ts
- capturas-temple.mjs
- medir-destellos.mjs
- redCaras.ts
- Pulido de la Capa 3 · Principios
- MiniPila.svelte
- ref_node_child_process
- capturas-defectos.mjs
- capturas-estratos.mjs
- capturas-motor-ficha.mjs
- capturas-parche.mjs
- relicario.ts
- capa3/fuego.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Conexiones.svelte
- medir-capa3.mjs
- capturas-itch-capa4.mjs
- ayudas.svelte.ts
- mantener.test.ts
- Capa 1 · Economía (fórmulas y balance)
- ayudaCapas.ts
- capturas-fundir.mjs
- medir-destellos-capa4.mjs
- Índice de la documentación
- cursores.mjs
- tick
- capturas-visual.mjs
- fotos.ts
- Pulido · Ritmo nuevo (10–12 h activas)
- escalado.test.ts
- Progreso
- desglose.ts
- capturas-pulido.mjs
- capturas-celular.mjs
- Capa 2 · Estratos
- Capa 2 · Red
- ComoFunciona.svelte
- Avalancha — novedades
- Pregunta.svelte
- Cómo quedó (fase 1A, para todos, sin la marca de beta)
- capturas-ios-app.mjs
- estadisticasAnonimas.ts
- state.ts
- constelacion.ts
- capa4_tabla.test.ts
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- Sí
- crearEstrella
- rafaga.test.ts
- Jugador
- seleccion.test.ts
- graficos-itch.mjs
- PilaGeo
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- strings/index.ts
- partida50.mjs
- medir-rendimiento.mjs
- Ritmo, balance e implementación
- Pulido · El mapa: cómo se entrelaza todo
- limpieza.test.ts
- deserializar
- comprobar.sh
- Colaborar en Avalancha
- espacio_tiempo.md
- formato
- estadoInicial
- cristal.ts
- relicarioFuego
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- estratos.ts
- README.md
- Capa 2 · Bucle, producción y balance
- ayudas.svelte.ts
- Capa 2 · Bucle, producción y balance
- pulido/mapa.md
- capturas-capa2.mjs
- Criticalidad.svelte
- infinito.ts
- sectores.ts
- Nucleosíntesis: la tabla periódica
- Pulido · Bifurcaciones fuego o hielo
- conexiones.ts
- defectos_cargas.md
- Avalancha — Capa 4: Vacío (diseño)
- Tabla.svelte
- planetas.md
- capturas-2.0.mjs
- Jugador
- bifurcaciones.test.ts

## God Nodes (most connected - your core abstractions)
1. `State` - 148 edges
2. `estadoInicial()` - 136 edges
3. `tick()` - 119 edges
4. `deserializar()` - 103 edges
5. `vitest` - 99 edges
6. `break_infinity.js` - 93 edges
7. `formato()` - 83 edges
8. `txt` - 76 edges
9. `jugar2()` - 72 edges
10. `formatoMult()` - 71 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa2.py
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Cómo está hecho (prompt 5, beta)` --references--> `fundir_nucleo()`  [INFERRED]
  docs/capa4/tabla_periodica.md → balance/sim_capa4.py
- `Debug (solo `import.meta.env.DEV`)` --references--> `rodar()`  [INFERRED]
  docs/capa1/interfaz.md → src/ui/juego.svelte.ts
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts

## Import Cycles
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/capas/capa3/fuego.ts -> src/capas/capa1/formulas.ts`
- 2-file cycle: `src/capas/capa1/formulas.ts -> src/core/gravedad.ts -> src/capas/capa1/formulas.ts`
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

## Communities (177 total, 16 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.04
Nodes (56): ablandar(), acierto(), acomodar(), avanzar_gigantes(), avanzar_oscura(), bot_anti(), bot_vacio(), brasas() (+48 more)

### Community 1 - "pantallas/Vacio.svelte"
Cohesion: 0.05
Nodes (80): altoLista, altoPanel, altoPi, bajo, comprar(), cruzar(), dentro, e10() (+72 more)

### Community 2 - "capa4_espacio.test.ts"
Cohesion: 0.12
Nodes (34): pulso, avanzarEspacio(), costoEspacio(), hayMejoraEspacio(), mejorarEspacio(), MEJORAS_ESPACIO, puedeEspacio(), topeEspacio() (+26 more)

### Community 3 - "Espacio.svelte"
Cohesion: 0.09
Nodes (23): A, EJ, foto, g(), gana, H, largo(), MARCAS (+15 more)

### Community 4 - "Avalancha — Guía Capa 4"
Cohesion: 0.08
Nodes (24): Avalancha — Guía Capa 4, Cómo trabajar, Dirección de arte: cósmico, pero no de IA, Lo que NO va (la cara de IA), Lo que SÍ va, Los assets, Mantenimiento, Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium (+16 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (90): Cómo quedó el Motor (fase 4, beta), Antes del 2026-11-30, abiertos(), desenrollar(), elegirReparto(), fraccionAngulo(), moverBorde(), partes() (+82 more)

### Community 6 - "sim_capa3.py"
Cohesion: 0.06
Nodes (47): l10(), ajustar_reparto(), sin_color(), brasas_al_fundir(), calor_pila(), cargar_pulido(), chequear(), completo() (+39 more)

### Community 7 - "capa2/defectos.ts"
Cohesion: 0.08
Nodes (47): abierto(), cargaActual(), cargaHecha(), CARGAS, cargasAbiertas(), cascadaX(), coloresX(), colorSinEfecto() (+39 more)

### Community 8 - "clips.ts"
Cohesion: 0.08
Nodes (31): RITMO_MAX, BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS (+23 more)

### Community 9 - "renumerar.py"
Cohesion: 0.24
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 10 - "juego.svelte.ts"
Cohesion: 0.03
Nodes (80): Revelado progresivo (`revelado` en config), Guías, Cómo quedó en el juego, Medidas, conFoto(), colapso(), MarcaBeta, historialVacio() (+72 more)

### Community 11 - "CFG1"
Cohesion: 0.05
Nodes (38): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), CFG1, INFINITO, CFG3, etapaMotor(), redConFuego(), tEquilibrio(), EN_LOG10 (+30 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (67): aDibujo(), ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, argEstelar(), arrastro, bajar() (+59 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.06
Nodes (42): enApp(), enIframe, esMovil(), EventoInstalar, instalar, leer(), marcarOfrecida(), pedirInstalacion() (+34 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.05
Nodes (42): acercar(), anchoTira, arrastrar(), arrastro, comprar(), dedos, derecho(), e (+34 more)

### Community 15 - "quieto"
Cohesion: 0.08
Nodes (36): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), caer(), pintar, pintar (+28 more)

### Community 16 - "autoActivo"
Cohesion: 0.13
Nodes (25): autoActivo(), apuntar(), avanzarOscura(), conOscura(), mediciones(), MEJORAS_EXPANSION, velocidadKepler(), velocidadReal() (+17 more)

### Community 17 - "PilaVisual"
Cohesion: 0.06
Nodes (4): radioTope(), Respuesta, PilaVisual, celdasLlena()

### Community 18 - "Capas.svelte"
Cohesion: 0.03
Nodes (89): svelte, hayAntiarena(), puedeRebobinar(), hayCriticalidad(), MEJORAS_CRITICALIDAD, MEJORAS_OSCURA, a, alto (+81 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (13): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+5 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.06
Nodes (39): CANALES, A, abierta, alto, altoPie, ANCHO, bajo, brillo (+31 more)

### Community 21 - "marcos.ts"
Cohesion: 0.16
Nodes (12): colorLluvia, dibujarMarco(), circulo(), Ctx, marco(), sacarFoto(), Toma, conMarco() (+4 more)

### Community 22 - "en.ts"
Cohesion: 0.07
Nodes (19): NODOS_FUEGO, en, es, MecTxt, N, NodoTxt, HERRAMIENTAS, i0 (+11 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (30): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), MODOS, Automat, Cantidad, COMPRAS_AUTO, EN_ORDEN (+22 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.09
Nodes (33): ALTO, ANCHO, anillos(), azar(), cache, circulo(), cola, dibujar() (+25 more)

### Community 25 - "capa4.test.ts"
Cohesion: 0.09
Nodes (19): Automatización (de todo el juego), Panel, autoDisponible(), encenderTodo(), Regla, autocomprar(), AUTOS_BETA, MARCA (+11 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.06
Nodes (60): cascadaCExtra(), colorSX(), completo(), DEFECTOS_11, densidadExtra(), recExp(), brilloEscarcha(), costoMejoraEscarcha() (+52 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.23
Nodes (3): EstratosLienzo, HIELO_PIEL(), pielCielo()

### Community 29 - "Estrella"
Cohesion: 0.07
Nodes (5): estrella(), espacio_nuevo(), estira(), Estrella, materia()

### Community 30 - "Beta.svelte"
Cohesion: 0.08
Nodes (31): APOYAR, DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, AvisoComunidad, avisoVacio() (+23 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.09
Nodes (27): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+19 more)

### Community 32 - "App.svelte"
Cohesion: 0.04
Nodes (52): PX_MAX, alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera (+44 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.05
Nodes (36): ayuda(), down(), focus(), leave(), mostrar(), ocultar(), FUENTES_V, abiertos (+28 more)

### Community 34 - "capa4_sim.test.ts"
Cohesion: 0.12
Nodes (39): colapsar(), colapsoAutoListo(), compresionNucleo(), masaAlColapsar(), masaColapso(), proximoColapso(), puedeColapsar(), tNucleo() (+31 more)

### Community 36 - "core/index.ts"
Cohesion: 0.05
Nodes (38): break_infinity.js, vitest, NIVEL_MAX_RED, magma(), HITOS, LISTA_HITOS, frenos(), ESPEJABLES (+30 more)

### Community 37 - "Espacio.svelte"
Cohesion: 0.10
Nodes (20): pintar, aguja, alto, ciclo, D, e, foto, H (+12 more)

### Community 38 - "gl.ts"
Cohesion: 0.09
Nodes (31): noSeEscribio, preguntar, tabla, BRILLO, CALOR, capas(), lineal(), luz() (+23 more)

### Community 39 - "Planetas.svelte"
Cohesion: 0.04
Nodes (81): polvo(), alcance, alineacion(), w(), alto, ang, arrastra, arrastrar() (+73 more)

### Community 41 - "pilaVisual.ts"
Cohesion: 0.15
Nodes (15): U_GEO, UBICAR, BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes (+7 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.04
Nodes (57): bajar(), cajaAlto, cajaAncho, comp, cuadro(), dedos, distancia(), Efecto (+49 more)

### Community 43 - "json"
Cohesion: 0.04
Nodes (19): curva(), probe(), snapshots(), AS, caliente(), P, PH, A (+11 more)

### Community 44 - "sonido.ts"
Cohesion: 0.12
Nodes (38): comprar(), encenderEstelar(), pulso(), hacer(), crearAtenuador(), crearLimite(), crearRefresco(), tomar() (+30 more)

### Community 45 - "Player"
Cohesion: 0.07
Nodes (5): bonos(), Bonos, por(), Player, Fuego

### Community 46 - "Arena"
Cohesion: 0.17
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 47 - "ritmo_balance.md"
Cohesion: 0.50
Nodes (4): Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 48 - "Estratos.svelte"
Cohesion: 0.05
Nodes (60): Implementado (fase 8, 2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), opticaCargas(), abierto, abrePieza(), AUTOS_ESTRATOS, canvas, colores (+52 more)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (19): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic() (+11 more)

### Community 50 - "capturas-cinematicas.mjs"
Cohesion: 0.12
Nodes (8): fallas, [out = 'capturas/pulido/f3', n = 'pc'], url, vite, [donde = 'local', modos = 'normal', solo], MODOS, PANTALLAS, REAL

### Community 51 - "Opciones.svelte"
Cohesion: 0.04
Nodes (67): ANILLO3, brillo, { lista, ver }, Pide, SISTEMAS, deFamilia(), ICONO, { ver } (+59 more)

### Community 52 - "motorPagina.ts"
Cohesion: 0.08
Nodes (46): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Pulido · Calor de la pila, dos temperaturas y Temple, En el juego (2026-12-01), Estado (2026-12-24) (+38 more)

### Community 53 - "arquitectura.md"
Cohesion: 0.18
Nodes (7): Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`)

### Community 54 - "lectores/vacio.ts"
Cohesion: 0.16
Nodes (19): brasasEsquirlaFuego(), limitarTermostato(), tVieja(), dec(), plano(), Plano, deDec(), ent() (+11 more)

### Community 55 - "banda"
Cohesion: 0.23
Nodes (3): Banda, banda(), caja()

### Community 56 - "bot4.ts"
Cohesion: 0.07
Nodes (53): implosionar(), puedeImplosionar(), entrarCapa4(), TIPOS_ESTRELLA, comprarEstelar(), costoEstelar(), elegirTipo(), hayEstelar() (+45 more)

### Community 57 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 58 - "Relicario.svelte"
Cohesion: 0.08
Nodes (25): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+17 more)

### Community 59 - "grillas.ts"
Cohesion: 0.14
Nodes (20): celdaEn(), celdaRadial(), DIAG, distancia(), donde(), duena(), enAnillo(), GEOMETRIAS (+12 more)

### Community 60 - "guardado.ts"
Cohesion: 0.06
Nodes (60): Puerta de la beta (fase 1B), campoInvalido(), Almacen, codigoValido(), entrarBeta(), hashCodigo(), leerAntesDeBeta(), normalizarCodigo() (+52 more)

### Community 61 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 62 - "RelicarioResumen.svelte"
Cohesion: 0.08
Nodes (25): efecto(), grado(), totales, color(), COLORES, filas, grado(), guardadas (+17 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "compresion.md"
Cohesion: 0.10
Nodes (14): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual, Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos (+6 more)

### Community 65 - "banda"
Cohesion: 0.22
Nodes (4): armarMuro(), capacidad(), Embudo, esPoro()

### Community 66 - "grillas.ts"
Cohesion: 0.11
Nodes (14): adentro, bin, fotos, granos, pila, radio, TAMANOS, LADO (+6 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "instrumento"
Cohesion: 0.31
Nodes (5): instrumento(), cuadro(), dibujar(), paso(), ajuste()

### Community 70 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 71 - "package.json"
Cohesion: 0.06
Nodes (30): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+22 more)

### Community 72 - "Opciones.svelte"
Cohesion: 0.04
Nodes (53): @fontsource/space-grotesk, escucharInstalacion(), anotar(), errores, escucharErrores(), NOTACIONES, copiarPartida(), entrarALaBeta() (+45 more)

### Community 73 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.03
Nodes (45): playwright-core, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], fallas, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_criticalidad', solo], fallas (+37 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "geometrias_capa4.mjs"
Cohesion: 0.25
Nodes (7): correr(), DIAG, GEO, hex(), radial(), RECTOS, xy()

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals (+8 more)

### Community 78 - "reinicios.ts"
Cohesion: 0.17
Nodes (15): 1. Mapa, 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Capa, CAPAS, Clave, NUCLEO (+7 more)

### Community 79 - "capturas-temple.mjs"
Cohesion: 0.18
Nodes (12): cdp(), edge, errores, ev(), foto(), fps(), pend, perfil (+4 more)

### Community 80 - "medir-destellos.mjs"
Cohesion: 0.15
Nodes (12): cdp(), cuadros, edge, errores, ESCENARIOS, ev(), pend, perfil (+4 more)

### Community 81 - "redCaras.ts"
Cohesion: 0.23
Nodes (15): brasas, lineas, ramas, vecinos(), cache, cara(), EMBLEMA, fuera() (+7 more)

### Community 82 - "Pulido de la Capa 3 · Principios"
Cohesion: 0.67
Nodes (3): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar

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

### Community 89 - "relicario.ts"
Cohesion: 0.18
Nodes (24): Inventario, disolverSel(), engarzarSel(), pulirSel(), acomodar(), conRel(), costoPulido(), costoPulidoLog10() (+16 more)

### Community 90 - "capa3/fuego.ts"
Cohesion: 0.07
Nodes (63): Cómo quedó el Escalado (fase 9, solo en la beta), Cómo quedó (fase 3, solo en la beta), Pulido · Las Brasas, de nuevo, Cómo quedó (fase 3, beta), cargasCompletas(), cristalesAlInfinito(), memoria(), nivelRed() (+55 more)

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
Cohesion: 0.15
Nodes (16): conPiel(), enCielo(), lugarPiel(), chip(), Destino, dice, Enlace, lados (+8 more)

### Community 96 - "medir-capa3.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

### Community 97 - "capturas-itch-capa4.mjs"
Cohesion: 0.18
Nodes (14): abrir(), cuadros, [dev = 'http://localhost:5173', prod = 'http://localhost:4173', out = 'marketing/itch/capa4'], dir, errores, espera(), guias, ir() (+6 more)

### Community 98 - "ayudas.svelte.ts"
Cohesion: 0.09
Nodes (35): Las liberaciones (se abren en momentos distintos), ultimaCompresion(), umbralLog10(), densidad(), efectoCompra(), tipCompra(), efecto(), tipAporte() (+27 more)

### Community 99 - "mantener.test.ts"
Cohesion: 0.15
Nodes (14): 2026-11-30, compraGrande(), DOBLE_MS, espera(), mantener(), cortar(), down(), move() (+6 more)

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 1), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 101 - "ayudaCapas.ts"
Cohesion: 0.10
Nodes (29): Iconos y paneles, POR_MEMORIA, COMPRAS_ESQUIRLAS, MEJORAS_HORNO, exp(), empuje(), masaGigantes(), canalCon() (+21 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "medir-destellos-capa4.mjs"
Cohesion: 0.33
Nodes (5): ESCENAS, espera(), medir(), pasados, [url = 'http://localhost:5173', solo]

### Community 104 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (pública desde la 3.0; los docs que dicen "beta" cuentan cómo se hizo; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "tick"
Cohesion: 0.07
Nodes (62): Infinito, Progreso fuera de línea (las dos capas), comprimir(), puedeComprimir(), MUTACIONES, congelada(), energiaPorGrano(), enInfinito() (+54 more)

### Community 107 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 108 - "fotos.ts"
Cohesion: 0.10
Nodes (15): nivelDe(), cargar(), entra(), crecer(), libres, pila, abrirFoto(), bajadas (+7 more)

### Community 109 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 110 - "escalado.test.ts"
Cohesion: 0.21
Nodes (8): topeCristales(), pasoTope(), toparCristales(), ajustes, caliente(), conFuego(), i0, MARCA

### Community 111 - "Progreso"
Cohesion: 0.09
Nodes (21): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Antes, Capa 2 (Fuego, en beta) (+13 more)

### Community 112 - "desglose.ts"
Cohesion: 0.14
Nodes (44): anillos(), cascadaC(), cascadaEf(), caudal(), Exp, GRANOS_MAX, multAnillos(), multCascada() (+36 more)

### Community 113 - "capturas-pulido.mjs"
Cohesion: 0.07
Nodes (23): enIgnicion(), fallas, MITAD, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_colapso', solo], abrir(), cola, [donde = 'local', out = 'capturas/pulido/despues', solo = 'pc,celu,chico', filtro = '', locale = 'es-AR'] (+15 more)

### Community 114 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 115 - "Capa 2 · Estratos"
Cohesion: 0.33
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 116 - "Capa 2 · Red"
Cohesion: 0.40
Nodes (5): Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

### Community 117 - "ComoFunciona.svelte"
Cohesion: 0.09
Nodes (23): CapaAyuda, entrada(), ACENTO, actual, avalanchas, caja, capa, costoAnillo() (+15 more)

### Community 118 - "Avalancha — novedades"
Cohesion: 0.15
Nodes (12): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, 2026-12-28 · versión 3.0.1 (+4 more)

### Community 121 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 122 - "estadisticasAnonimas.ts"
Cohesion: 0.39
Nodes (7): finCapa2(), activas(), enviar(), eventosNuevos(), franja(), mirar(), sinRastreo()

### Community 123 - "state.ts"
Cohesion: 0.08
Nodes (44): antiarenaSola(), brasasRebobinar(), MEJORAS_ANTIARENA, rebobinar(), Canal, CFG4, Config4, Empuje (+36 more)

### Community 124 - "constelacion.ts"
Cohesion: 0.29
Nodes (5): Astro, CLASES, CONSTELACION, ESTRELLA, [RA0, D0]

### Community 125 - "capa4_tabla.test.ts"
Cohesion: 0.23
Nodes (12): elegir(), TODOS, { de }, LINEAS, Familia, familia(), FAMILIAS, grupo() (+4 more)

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.20
Nodes (8): Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Cómo está hecho (prompt 6, beta), Los otros 18 (2026-12-25, beta; efectos aprobados por Feli), Nebulosa (antes, la Escarcha) y el Vidrio

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "Sí"
Cohesion: 0.09
Nodes (19): Capa 4 · Dirección de arte, Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`) (+11 more)

### Community 129 - "crearEstrella"
Cohesion: 0.10
Nodes (17): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, bien, foto (+9 more)

### Community 130 - "rafaga.test.ts"
Cohesion: 0.11
Nodes (15): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Inicio, Ráfaga y toques (pulido final, 2026-12-28), Tienda, poner(), ubicarLibre() (+7 more)

### Community 132 - "seleccion.test.ts"
Cohesion: 0.23
Nodes (5): gota(), LUZ_ESTRATO(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "graficos-itch.mjs"
Cohesion: 0.33
Nodes (7): CAPAS, cruda(), cuarteada(), dato(), disco(), letra(), PIEZAS

### Community 134 - "PilaGeo"
Cohesion: 0.12
Nodes (13): Antiarena (Escandio), Geometria, nuevaPila(), PilaGeo, Pedido, vacia(), Foto, fundir() (+5 more)

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Entrada y Colapso"
Cohesion: 0.33
Nodes (5): Dos temperaturas, El Colapso, Entrada y Colapso, La entrada (una sola vez), La Gravedad: el empuje base, visible

### Community 137 - "capturas-motor.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'], vib() (+1 more)

### Community 138 - "strings/index.ts"
Cohesion: 0.05
Nodes (44): Moneda, Via, MARCAS, max, s, teq, corre(), cuanto() (+36 more)

### Community 139 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.09
Nodes (15): [dir, dev = 'http://localhost:5173'], srv, TIPOS, cdp(), edge, errores, espera(), ev() (+7 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.10
Nodes (18): Guías y ayuda, Logros que son progresión (todas las capas), Los 18 logros de la Capa 4 (2026-12-24, beta), Reglas, Tipos de recompensa, Antes: con 7 niveles estelares (2026-12-24), Cómo se recalibró (2026-12-25), Lo que dan el simulador y el juego (2026-12-25) (+10 more)

### Community 142 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 143 - "limpieza.test.ts"
Cohesion: 0.17
Nodes (21): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`) (+13 more)

### Community 144 - "deserializar"
Cohesion: 0.05
Nodes (45): 2. Deuda conocida (por gravedad), Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), Receta: agregar una capa (Capa N), migrarRelicario() (+37 more)

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 149 - "formato"
Cohesion: 0.08
Nodes (36): BANDA, binario(), cientifica(), CUADROS, dec(), exponente(), formato(), grupo() (+28 more)

### Community 150 - "estadoInicial"
Cohesion: 0.06
Nodes (34): CFG2, DefectoId, DEFECTOS, NODOS, TIPOS, estadoInicial(), Pieza, A3 (+26 more)

### Community 153 - "relicarioFuego"
Cohesion: 0.19
Nodes (20): Cómo quedó (fase 7, beta), cerrarInfinito(), ambar(), casilleros(), elegirSola(), encenderFuego(), fusionAutomatica(), inventarioLleno() (+12 more)

### Community 157 - "estratos.ts"
Cohesion: 0.09
Nodes (54): Qué se desbloquea, Cómo quedó la Ignición (fase 10, solo en la beta), umbralDe(), precioLog10(), deshielo(), MEJORAS_ESCARCHA, abrirEstrato(), abrirLlenos() (+46 more)

### Community 159 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 161 - "ayudas.svelte.ts"
Cohesion: 0.07
Nodes (62): Cómo quedó (fase 6, beta), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva(), expCascada, expCaudal (+54 more)

### Community 162 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.14
Nodes (10): Capa 1 · Compresión e Infinito, Compresión, Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales, Balance (2026-11-25) (+2 more)

### Community 163 - "pulido/mapa.md"
Cohesion: 0.14
Nodes (10): Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Pulido · Defectos con giro, Pulido · Limpieza, Pulido · El Motor: la página de la capa (+2 more)

### Community 164 - "capturas-capa2.mjs"
Cohesion: 0.09
Nodes (20): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+12 more)

### Community 165 - "Criticalidad.svelte"
Cohesion: 0.17
Nodes (27): aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), css(), cuerpoNegro(), DRAPER (+19 more)

### Community 168 - "infinito.ts"
Cohesion: 0.06
Nodes (48): Deshielo, nodo de fuego nuevo, Dónde se ven, Hecho (2026-11-30, rama `julian/hitos-fundicion`), La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2, Config1, Curva, MutId (+40 more)

### Community 170 - "sectores.ts"
Cohesion: 0.36
Nodes (6): Sector, SECTORES, COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 174 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 175 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 180 - "conexiones.ts"
Cohesion: 0.11
Nodes (34): En el código (fase 5, solo en la beta), Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), Fase 9 (beta), La Red de fuego, escarchaEterna(), esquirlasPorSegundo() (+26 more)

### Community 181 - "defectos_cargas.md"
Cohesion: 0.67
Nodes (3): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, En el juego (fase 8, 2026-11-26, solo en la beta)

### Community 186 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 190 - "Tabla.svelte"
Cohesion: 0.10
Nodes (24): e, ELEMENTOS, foto, fuertes, gris(), grupo(), LLAMA, nh (+16 more)

### Community 196 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 207 - "bifurcaciones.test.ts"
Cohesion: 0.14
Nodes (27): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor (+19 more)

## Knowledge Gaps
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `pantallas/Vacio.svelte`, `capa4_espacio.test.ts`, `CFG1`, `Capas.svelte`, `marcos.ts`, `en.ts`, `Automatizacion.svelte`, `capa4.test.ts`, `Beta.svelte`, `estratosLienzo.ts`, `capa4_sim.test.ts`, `Planetas.svelte`, `pilaVisual.ts`, `sonido.ts`, `Opciones.svelte`, `lectores/vacio.ts`, `bot4.ts`, `grillas.ts`, `guardado.ts`, `grillas.ts`, `motorFuego.ts`, `package.json`, `reinicios.ts`, `ref_node_child_process`, `mantener.test.ts`, `ayudaCapas.ts`, `tick`, `fotos.ts`, `escalado.test.ts`, `desglose.ts`, `state.ts`, `capa4_tabla.test.ts`, `botones_capa.test.ts`, `rafaga.test.ts`, `seleccion.test.ts`, `PilaGeo`, `strings/index.ts`, `deserializar`, `formato`, `estadoInicial`, `Criticalidad.svelte`, `sectores.ts`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.03880317905563347 - nodes in this community are weakly interconnected._
- **Why does `formato()` connect `formato` to `pantallas/Vacio.svelte`, `capa4_espacio.test.ts`, `Motor.svelte`, `capa2/defectos.ts`, `juego.svelte.ts`, `CFG1`, `Red.svelte`, `Instalar.svelte`, `Capas.svelte`, `pantallas/Colapso.svelte`, `Automatizacion.svelte`, `Escarcha.svelte`, `App.svelte`, `Estadisticas.svelte`, `Pila.svelte`, `Estratos.svelte`, `Opciones.svelte`, `bot4.ts`, `Relicario.svelte`, `instrumento`, `Opciones.svelte`, `capa3/fuego.ts`, `ayudas.svelte.ts`, `desglose.ts`, `ComoFunciona.svelte`, `strings/index.ts`, `ayudas.svelte.ts`, `conexiones.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `pantallas/Vacio.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.052125100240577385 - nodes in this community are weakly interconnected._
- **Why does `playwright-core` connect `ref_node_fs` to `capturas-cinematicas.mjs`, `package.json`, `ref_node_child_process`, `capturas-itch-capa4.mjs`, `medir-destellos-capa4.mjs`, `capturas-pulido.mjs`, `graficos-itch.mjs`, `medir-rendimiento.mjs`, `capturas-capa2.mjs`, `capturas-2.0.mjs`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._