# Graph Report - Avalancha  (2026-12-30)

## Corpus Check
- 491 files · ~556,209 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .bin 5, (none) 3)

## Summary
- 5160 nodes · 15469 edges · 177 communities (157 shown, 20 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 492 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `683a9530`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sim_capa4.py
- pantallas/Vacio.svelte
- Espacio.svelte
- Espacio.svelte
- Avalancha — Guía Capa 4
- Motor.svelte
- sim_capa3.py
- capa2/defectos.ts
- pase.ts
- renumerar.py
- juego.svelte.ts
- state.ts
- Red.svelte
- Instalar.svelte
- Elementos.svelte
- Supernova.svelte
- CFG4
- PilaVisual
- Cabecera.svelte
- play
- pantallas/Colapso.svelte
- Arena
- recompensas.test.ts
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
- bot3.ts
- historial.ts
- gl.ts
- Planetas.svelte
- Lienzo
- arquitectura.md
- Pila.svelte
- json
- sonido.ts
- Player
- capturas-colapso.mjs
- ritmo_balance.md
- sim_capa2.py
- capturas-cinematicas.mjs
- Opciones.svelte
- capa3/fuego.ts
- .recibir
- canal
- formato
- nebulosa.ts
- Escalado e Ignición
- Relicario.svelte
- Paneles.svelte
- guardado.ts
- mover1
- RelicarioResumen.svelte
- capturas-itch.mjs
- compresion.md
- banda
- grillas.ts
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- Cómo quedó el Motor (fase 4, beta)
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
- Avalancha — instrucciones para Claude Code
- MiniPila.svelte
- ref_node_child_process
- capturas-defectos.mjs
- capturas-estratos.mjs
- capturas-motor-ficha.mjs
- capturas-parche.mjs
- core/index.ts
- hitos.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- Conexiones.svelte
- medir-capa3.mjs
- capturas-itch-capa4.mjs
- estelar.ts
- apretarNodo
- Capa 1 · Economía (fórmulas y balance)
- radioTope
- capturas-fundir.mjs
- mantener
- Índice de la documentación
- cursores.mjs
- capturas-visual.mjs
- relicario.test.ts
- Pulido · Ritmo nuevo (10–12 h activas)
- capa4_criticalidad.test.ts
- Progreso
- ComoFunciona.svelte
- capturas-pulido.mjs
- capturas-celular.mjs
- ayuda
- .vestir
- Capa 2 · Defectos
- Avalancha — novedades
- Capa 2 · Interfaz de Cristalización
- arco
- capturas-ios-app.mjs
- Pulido · El mapa: cómo se entrelaza todo
- deserializar
- constelacion.ts
- relicario.ts
- Endgame: cuatro mecánicas nuevas
- botones_capa.test.ts
- Sí
- anillo3.test.ts
- rafaga.test.ts
- Jugador
- seleccion.test.ts
- graficos-itch.mjs
- PilaGeo
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- Capas.svelte
- partida50.mjs
- medir-rendimiento.mjs
- Ritmo, balance e implementación
- PopComunidad.svelte
- comprobar.sh
- relicarioFuego
- Colaborar en Avalancha
- espacio_tiempo.md
- formato.ts
- Temperatura, Motor de Brasas y reparto del calor
- cristal.ts
- escarcha_reliquias.test.ts
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Estratos.svelte
- README.md
- ayudas.svelte.ts
- Capa 2 · Bucle, producción y balance
- pulido/mapa.md
- capturas-capa2.mjs
- Criticalidad.svelte
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- sectores.ts
- Capa 1 · La pila (física y pila visual)
- Nucleosíntesis: la tabla periódica
- Pulido · Bifurcaciones fuego o hielo
- lupaA
- Avalancha — Capa 4: Vacío (diseño)
- Ayuda.svelte
- crearEstrella
- Capa 4 · Dirección de arte
- planetas.md
- capturas-2.0.mjs
- Jugador
- bifurcaciones.ts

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
- `Puñado` --references--> `punado()`  [INFERRED]
  docs/capa1/economia.md → src/core/tick.ts
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Qué es` --references--> `finCapa2()`  [INFERRED]
  docs/capa2/bucle_y_balance.md → src/capas/capa2/infinito.ts
- `Fase 11 (auditoría)` --references--> `densidadFuego()`  [INFERRED]
  docs/capa3/temperatura_motor.md → src/capas/capa3/fuego.ts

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

## Communities (177 total, 20 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.04
Nodes (56): ablandar(), acierto(), acomodar(), avanzar_gigantes(), avanzar_oscura(), bot_anti(), bot_vacio(), brasas() (+48 more)

### Community 1 - "pantallas/Vacio.svelte"
Cohesion: 0.04
Nodes (93): altoLista, altoPanel, altoPi, bajo, comprar(), cruzar(), dentro, e10() (+85 more)

### Community 2 - "Espacio.svelte"
Cohesion: 0.05
Nodes (49): pulso, avanzarEspacio(), costoEspacio(), hayMejoraEspacio(), mejorarEspacio(), MEJORAS_ESPACIO, puedeEspacio(), topeEspacio() (+41 more)

### Community 3 - "Espacio.svelte"
Cohesion: 0.10
Nodes (20): A, EJ, foto, g(), gana, H, largo(), MARCAS (+12 more)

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
Cohesion: 0.06
Nodes (78): En el juego (fase 8, 2026-11-26, solo en la beta), baseAnillo(), cargaActual(), cargaHecha(), CARGAS, cargasAbiertas(), cargasCompletas(), cascadaCExtra() (+70 more)

### Community 8 - "pase.ts"
Cohesion: 0.10
Nodes (26): aB64(), codificarPase(), deB64(), decodificarPase(), ErrorPase, FalloPase, fnv(), LARGO_MAX_URL (+18 more)

### Community 9 - "renumerar.py"
Cohesion: 0.24
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 10 - "juego.svelte.ts"
Cohesion: 0.04
Nodes (66): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Inicio, Revelado progresivo (`revelado` en config), Tienda, Cómo quedó la Ignición (fase 10, solo en la beta), Reglas vigentes, Rendimiento y batería (+58 more)

### Community 11 - "state.ts"
Cohesion: 0.10
Nodes (32): brasasRebobinar(), rebobinar(), Canal, Config4, Efecto, Empuje, MejoraAdentro, MejoraEspacio (+24 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (54): ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, argEstelar(), arrastro, bifurca, caja (+46 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.07
Nodes (39): PWA (`public/manifest.webmanifest`), Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), exportar(), enApp(), enIframe, esMovil(), EventoInstalar, leer() (+31 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.04
Nodes (53): acercar(), anchoTira, arrastrar(), arrastro, comprar(), dedos, derecho(), e (+45 more)

### Community 15 - "Supernova.svelte"
Cohesion: 0.06
Nodes (44): e, ELEMENTOS, foto, fuertes, gris(), grupo(), LLAMA, nh (+36 more)

### Community 16 - "CFG4"
Cohesion: 0.05
Nodes (58): apuntar(), avanzarOscura(), conOscura(), mediciones(), MEJORAS_EXPANSION, MEJORAS_OSCURA, velocidadKepler(), velocidadReal() (+50 more)

### Community 18 - "Cabecera.svelte"
Cohesion: 0.06
Nodes (38): hayAntiarena(), implosionar(), MEJORAS_ANTIARENA, puedeImplosionar(), puedeRebobinar(), a, alto, caer() (+30 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (13): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+5 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.05
Nodes (47): CANALES, A, abierta, alto, altoPie, ANCHO, bajo, brillo (+39 more)

### Community 21 - "Arena"
Cohesion: 0.17
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 22 - "recompensas.test.ts"
Cohesion: 0.04
Nodes (45): Progreso fuera de línea (las dos capas), Ausencia, eficienciaFuera(), fueraDeLinea(), fueraDeLineaPasos(), topeHoras(), COMPRAS_ESQUIRLAS, NODOS_FUEGO (+37 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (34): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), MODOS, Hito, Automat, AUTOS_BETA, Cantidad (+26 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.08
Nodes (38): ALTO, ANCHO, anillos(), azar(), cache, celdasLlena(), circulo(), cola (+30 more)

### Community 25 - "Vigia"
Cohesion: 0.15
Nodes (12): Problemas conocidos, SECRETOS, capicua(), Contadores, contadoresVacios(), monocromo(), num(), transicion() (+4 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.07
Nodes (51): DEFECTOS_11, costoMejoraEscarcha(), crecerEscarcha(), crecimientoEscarcha(), deshielo(), escarchaActiva(), escarchaEterna(), esquirlasAlRomper() (+43 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.16
Nodes (3): Banda, EstratosLienzo, rgb()

### Community 29 - "Estrella"
Cohesion: 0.07
Nodes (5): estrella(), espacio_nuevo(), estira(), Estrella, materia()

### Community 30 - "comunidad.ts"
Cohesion: 0.10
Nodes (19): finCapa2(), APOYAR, DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, instalar (+11 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (26): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+18 more)

### Community 32 - "App.svelte"
Cohesion: 0.04
Nodes (56): Cómo quedó (fase 3, solo en la beta), La Fundición, PX_MAX, puedeFundir(), seVeFundir(), alCuerpo(), { arena = false }, confirmar() (+48 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (33): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+25 more)

### Community 34 - "Debug.svelte"
Cohesion: 0.05
Nodes (60): Iconos y paneles, POR_MEMORIA, ignicion(), colapsar(), colapsoAutoListo(), compresionNucleo(), entrarCapa4(), masaAlColapsar() (+52 more)

### Community 36 - "bot3.ts"
Cohesion: 0.06
Nodes (85): Cómo quedó el Escalado (fase 9, solo en la beta), Las liberaciones (se abren en momentos distintos), autoActivo(), comprimir(), puedeComprimir(), ultimaCompresion(), umbralLog10(), congelada() (+77 more)

### Community 37 - "historial.ts"
Cohesion: 0.11
Nodes (20): contarAvalancha(), Corrida, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha(), num() (+12 more)

### Community 38 - "gl.ts"
Cohesion: 0.07
Nodes (45): duena(), nube, pintar, noSeEscribio, preguntar, tabla, pintar, pozo (+37 more)

### Community 39 - "Planetas.svelte"
Cohesion: 0.03
Nodes (85): polvo(), alcance, alineacion(), w(), alto, ang, arrastra, arrastrar() (+77 more)

### Community 41 - "arquitectura.md"
Cohesion: 0.13
Nodes (10): 1. Mapa, 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad (+2 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.05
Nodes (50): cajaAlto, cajaAncho, colorLluvia, comp, dedos, dibujarMarco(), distancia(), Efecto (+42 more)

### Community 43 - "json"
Cohesion: 0.04
Nodes (19): curva(), probe(), snapshots(), AS, caliente(), P, PH, A (+11 more)

### Community 44 - "sonido.ts"
Cohesion: 0.06
Nodes (61): Capa 1 · Compresión e Infinito, Compresión, Infinito, RITMO_MAX, comprar(), BRILLO, C, canvas1080() (+53 more)

### Community 45 - "Player"
Cohesion: 0.07
Nodes (5): bonos(), Bonos, por(), Player, Fuego

### Community 46 - "capturas-colapso.mjs"
Cohesion: 0.14
Nodes (10): enIgnicion(), fallas, MITAD, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_colapso', solo], ESCENAS, espera(), medir() (+2 more)

### Community 47 - "ritmo_balance.md"
Cohesion: 0.40
Nodes (5): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 49 - "sim_capa2.py"
Cohesion: 0.07
Nodes (19): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), _load(), pick_relic() (+11 more)

### Community 50 - "capturas-cinematicas.mjs"
Cohesion: 0.12
Nodes (8): fallas, [out = 'capturas/pulido/f3', n = 'pc'], url, vite, [donde = 'local', modos = 'normal', solo], MODOS, PANTALLAS, REAL

### Community 51 - "Opciones.svelte"
Cohesion: 0.04
Nodes (67): ANILLO3, brillo, { lista, ver }, Pide, SISTEMAS, ICONO, { ver }, GRIS_LOGRO (+59 more)

### Community 52 - "capa3/fuego.ts"
Cohesion: 0.04
Nodes (123): En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Pulido · Calor de la pila, dos temperaturas y Temple (+115 more)

### Community 54 - "canal"
Cohesion: 0.27
Nodes (12): brasasEsquirlaFuego(), tVieja(), Plano, deDec(), ent(), pos(), leerFuego(), leerAutomat() (+4 more)

### Community 55 - "formato"
Cohesion: 0.07
Nodes (33): bajar(), mantener(), soltar(), tecla(), efectoCompra(), esq(), tipCompra(), abrePieza() (+25 more)

### Community 56 - "nebulosa.ts"
Cohesion: 0.19
Nodes (21): CompraNebulosa, comprarNebulosa(), costoNebulosaLog10(), crecerNebulosa(), esPieza(), hayNebulosa(), hayTelescopio(), MEJORAS_NEBULOSA (+13 more)

### Community 57 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 58 - "Relicario.svelte"
Cohesion: 0.07
Nodes (32): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+24 more)

### Community 59 - "Paneles.svelte"
Cohesion: 0.12
Nodes (12): caraReliquia(), pintar(), ANILLO_8, { tipo, halo = '', centro = '' }, hayEleccion(), abierto, afuera(), cerrar() (+4 more)

### Community 60 - "guardado.ts"
Cohesion: 0.08
Nodes (45): Puerta de la beta (fase 1B), campoInvalido(), Almacen, codigoValido(), entrarBeta(), hashCodigo(), leerAntesDeBeta(), normalizarCodigo() (+37 more)

### Community 61 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 62 - "RelicarioResumen.svelte"
Cohesion: 0.12
Nodes (17): grado(), color(), COLORES, filas, grado(), guardadas, huecos, inventario (+9 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "compresion.md"
Cohesion: 0.15
Nodes (9): Capa 2 · Red, Costos (log10 de Cristales), Forma, Nodos, Accesibilidad, Estilo: visual, sonido, accesibilidad y textos, Identidad visual, Reglas fijas (+1 more)

### Community 65 - "banda"
Cohesion: 0.20
Nodes (7): Vista: el embudo 2D, armarMuro(), banda(), capacidad(), Embudo, esPoro(), caja()

### Community 66 - "grillas.ts"
Cohesion: 0.04
Nodes (55): adentro, bin, fotos, granos, pila, radio, TAMANOS, U_GEO (+47 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "Cómo quedó el Motor (fase 4, beta)"
Cohesion: 0.20
Nodes (19): Cómo quedó el Motor (fase 4, beta), abiertos(), elegirReparto(), fraccionAngulo(), moverBorde(), partes(), ponerBorde(), ponerParte() (+11 more)

### Community 70 - "motorFuego.ts"
Cohesion: 0.19
Nodes (10): ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro, periodo() (+2 more)

### Community 71 - "package.json"
Cohesion: 0.08
Nodes (29): dependencies, break_infinity.js@^2.2.0, @fontsource/lekton@^5.3.1, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+21 more)

### Community 72 - "Opciones.svelte"
Cohesion: 0.05
Nodes (43): escucharInstalacion(), anotar(), errores, escucharErrores(), entrarALaBeta(), reemplazarPartida(), volverDeLaBeta(), capaDe() (+35 more)

### Community 73 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.03
Nodes (46): playwright-core, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], fallas, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_criticalidad', solo], fallas (+38 more)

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

### Community 82 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.29
Nodes (6): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas

### Community 83 - "MiniPila.svelte"
Cohesion: 0.21
Nodes (14): activas, caidos, clic(), cola, derrumbar(), derrumbes, encolar(), h (+6 more)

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

### Community 89 - "core/index.ts"
Cohesion: 0.04
Nodes (69): break_infinity.js, vitest, CFG1, INFINITO, CFG2, infinito(), NIVEL_MAX_RED, CFG3 (+61 more)

### Community 90 - "hitos.ts"
Cohesion: 0.17
Nodes (17): Hecho (2026-11-30, rama `julian/hitos-fundicion`), arranqueHitos(), cristalesHito(), HITOS, HITOS_HECHOS, LISTA_HITOS, proximoHito(), tieneHito() (+9 more)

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

### Community 98 - "estelar.ts"
Cohesion: 0.33
Nodes (9): encenderEstelar(), pulso(), TIPOS_ESTRELLA, comprarEstelar(), costoEstelar(), elegirTipo(), hayEstelar(), puedeComprarEstelar() (+1 more)

### Community 99 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 100 - "Capa 1 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 1 · Economía (fórmulas y balance), Cascada (desde la Compresión 1), Caudal, Colores, Duración objetivo (medida con `python balance/sim_capa1.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "mantener"
Cohesion: 0.18
Nodes (11): DOBLE_MS, espera(), mantener(), cortar(), down(), move(), paso(), PASO_MIN_MS (+3 more)

### Community 104 - "Índice de la documentación"
Cohesion: 0.25
Nodes (8): Capa 1 · Arena, Capa 2 · Cristalización, Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), Capa 4 · Vacío (pública desde la 3.0; los docs que dicen "beta" cuentan cómo se hizo; leer solo el archivo del sistema que tocás), General, No leer salvo pedido, Índice de la documentación

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 107 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 108 - "relicario.test.ts"
Cohesion: 0.12
Nodes (20): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Fusión, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`) (+12 more)

### Community 109 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 110 - "capa4_criticalidad.test.ts"
Cohesion: 0.06
Nodes (35): avanzarGigantes(), cambiarPapel(), hayCriticalidad(), MEJORAS_CRITICALIDAD, papelLleno(), papelTope(), alto, c (+27 more)

### Community 111 - "Progreso"
Cohesion: 0.17
Nodes (11): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Progreso (+3 more)

### Community 112 - "ComoFunciona.svelte"
Cohesion: 0.06
Nodes (95): Cómo quedó (fase 6, beta), Cómo quedó la Temperatura (fase 3, beta), anillos(), cascadaC(), cascadaEf(), caudal(), costoCascada(), costoCaudal() (+87 more)

### Community 113 - "capturas-pulido.mjs"
Cohesion: 0.10
Nodes (18): abrir(), cola, [donde = 'local', out = 'capturas/pulido/despues', solo = 'pc,celu,chico', filtro = '', locale = 'es-AR'], espera(), fallas, foto(), GRUPOS, panel() (+10 more)

### Community 114 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 115 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 117 - "Capa 2 · Defectos"
Cohesion: 0.33
Nodes (5): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 118 - "Avalancha — novedades"
Cohesion: 0.17
Nodes (11): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, 2026-12-28 · versión 3.0.1 (+3 more)

### Community 119 - "Capa 2 · Interfaz de Cristalización"
Cohesion: 0.40
Nodes (5): Capa 2 · Interfaz de Cristalización, En la Arena con la Capa 2, Estética helada (`hielo.css`), Momentos, Navegación

### Community 120 - "arco"
Cohesion: 0.21
Nodes (12): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+4 more)

### Community 121 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 122 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 123 - "deserializar"
Cohesion: 0.06
Nodes (40): 2. Deuda conocida (por gravedad), Versiones y migraciones (refactor-escalable), Receta: agregar una capa (Capa N), Antes del 2026-11-30, autoDisponible(), encenderTodo(), desenrollar(), logrosConPremio() (+32 more)

### Community 124 - "constelacion.ts"
Cohesion: 0.29
Nodes (5): Astro, CLASES, CONSTELACION, ESTRELLA, [RA0, D0]

### Community 125 - "relicario.ts"
Cohesion: 0.20
Nodes (17): engarzarSel(), ambar(), desequipar(), efectoTipo(), equipadas(), equipar(), espacios(), fuegoRelX() (+9 more)

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.18
Nodes (9): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Cómo está hecho (prompt 6, beta), Los otros 18 (2026-12-25, beta; efectos aprobados por Feli) (+1 more)

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "Sí"
Cohesion: 0.18
Nodes (11): Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+3 more)

### Community 129 - "anillo3.test.ts"
Cohesion: 0.36
Nodes (8): pulirSel(), costoPulido(), costoPulidoLog10(), puedePulir(), pulir(), A3, con(), esquirlas()

### Community 130 - "rafaga.test.ts"
Cohesion: 0.22
Nodes (8): Ráfaga y toques (pulido final, 2026-12-28), CICLO_MS, Pico, PICO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 132 - "seleccion.test.ts"
Cohesion: 0.25
Nodes (5): gota(), LUZ_ESTRATO(), mezcla(), SALTO_MS, Seleccion

### Community 133 - "graficos-itch.mjs"
Cohesion: 0.33
Nodes (7): CAPAS, cruda(), cuarteada(), dato(), disco(), letra(), PIEZAS

### Community 134 - "PilaGeo"
Cohesion: 0.11
Nodes (17): Geometria, nuevaPila(), PilaGeo, vacia(), pintar, llena(), pintar, pintar (+9 more)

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
Nodes (61): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), svelte, UMBRALES_TEMPLE, Moneda, Via, irA(), MARCAS, max (+53 more)

### Community 139 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.08
Nodes (16): TIPOS, [dir, dev = 'http://localhost:5173'], srv, TIPOS, cdp(), edge, errores, espera() (+8 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.10
Nodes (18): Guías y ayuda, Logros que son progresión (todas las capas), Los 18 logros de la Capa 4 (2026-12-24, beta), Reglas, Tipos de recompensa, Antes: con 7 niveles estelares (2026-12-24), Cómo se recalibró (2026-12-25), Lo que dan el simulador y el juego (2026-12-25) (+10 more)

### Community 144 - "PopComunidad.svelte"
Cohesion: 0.13
Nodes (22): etapaMotor(), SECTORES, Partida, Historial, AvisoComunidad, avisoVacio(), CADA_S, contar() (+14 more)

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "relicarioFuego"
Cohesion: 0.19
Nodes (24): Inventario, Cómo quedó (fase 7, beta), tomar(), acomodar(), casilleros(), conRel(), disolver(), elegir() (+16 more)

### Community 149 - "formato.ts"
Cohesion: 0.21
Nodes (14): BANDA, binario(), cientifica(), CUADROS, dec(), exponente(), grupo(), LETRAS (+6 more)

### Community 150 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.33
Nodes (6): El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 152 - "escarcha_reliquias.test.ts"
Cohesion: 0.07
Nodes (25): Los 7 principios, Pulido de la Capa 3 · Principios, Reglas al implementar, Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, migrarRelicario() (+17 more)

### Community 157 - "Estratos.svelte"
Cohesion: 0.04
Nodes (115): Automatización (de todo el juego), Panel, Qué se desbloquea, Cómo se ve, Antes de empezar: migración de partidas, Cómo quedó (fase 1A, para todos, sin la marca de beta), 2026-11-30, Capa 2 (Fuego, en beta) (+107 more)

### Community 161 - "ayudas.svelte.ts"
Cohesion: 0.05
Nodes (72): Config1, Curva, MUTACIONES, MutId, curva(), expColor(), expMutacion(), masAllaDelInfinito() (+64 more)

### Community 162 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.10
Nodes (16): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+8 more)

### Community 163 - "pulido/mapa.md"
Cohesion: 0.15
Nodes (9): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, Escarcha eterna (Frío con fuego), Fase 11 (auditoría), El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Pulido · Limpieza, Pulido · El Motor: la página de la capa (+1 more)

### Community 164 - "capturas-capa2.mjs"
Cohesion: 0.09
Nodes (20): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+12 more)

### Community 165 - "Criticalidad.svelte"
Cohesion: 0.10
Nodes (34): instrumento(), cuadro(), dibujar(), paso(), alCuerpo(), { T, titulo, tabla, si, no, aceptar, cerrar, error = '' }, aRgb(), campana() (+26 more)

### Community 168 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 170 - "sectores.ts"
Cohesion: 0.29
Nodes (7): requisitoSector(), Sector, fichaSector(), COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 172 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.40
Nodes (4): Capa 1 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual

### Community 174 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 175 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 178 - "lupaA"
Cohesion: 0.40
Nodes (4): lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 186 - "Avalancha — Capa 4: Vacío (diseño)"
Cohesion: 0.50
Nodes (3): Avalancha — Capa 4: Vacío (diseño), Cómo se entrelaza todo, Resumen

### Community 187 - "Ayuda.svelte"
Cohesion: 0.13
Nodes (20): Distribución, Guías, a, anillo, caja, cerrar(), clave, poner() (+12 more)

### Community 190 - "crearEstrella"
Cohesion: 0.10
Nodes (17): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, bien, foto (+9 more)

### Community 193 - "Capa 4 · Dirección de arte"
Cohesion: 0.18
Nodes (8): Capa 4 · Dirección de arte, Prohibido, Qué hay hecho, Cómo quedó (2026-12-24, beta), Estética del vacío, La Supernova (fin de la capa), Puente a la Capa 5, Supernova, estética y puente a la Capa 5

### Community 196 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 207 - "bifurcaciones.ts"
Cohesion: 0.20
Nodes (21): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), lado(), abismoHeladoLog10(), BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada(), ecoFrio() (+13 more)

## Knowledge Gaps
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `pantallas/Vacio.svelte`, `Espacio.svelte`, `capa2/defectos.ts`, `pase.ts`, `recompensas.test.ts`, `Automatizacion.svelte`, `Vigia`, `estratosLienzo.ts`, `Debug.svelte`, `bot3.ts`, `historial.ts`, `Planetas.svelte`, `Pila.svelte`, `sonido.ts`, `Opciones.svelte`, `capa3/fuego.ts`, `guardado.ts`, `grillas.ts`, `motorFuego.ts`, `package.json`, `reinicios.ts`, `ref_node_child_process`, `hitos.ts`, `mantener`, `relicario.test.ts`, `capa4_criticalidad.test.ts`, `ComoFunciona.svelte`, `deserializar`, `botones_capa.test.ts`, `anillo3.test.ts`, `rafaga.test.ts`, `seleccion.test.ts`, `PilaGeo`, `Capas.svelte`, `PopComunidad.svelte`, `escarcha_reliquias.test.ts`, `ayudas.svelte.ts`, `Criticalidad.svelte`, `sectores.ts`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.03880317905563347 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `bot3.ts` to `sim_capa3.py`, `capa3/fuego.ts`, `formato`, `Escalado e Ignición`, `formato.ts`, `Estratos.svelte`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `pantallas/Vacio.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.03973013493253373 - nodes in this community are weakly interconnected._
- **Why does `soft_cristales()` connect `sim_capa3.py` to `bot3.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._