# Graph Report - Avalancha  (2026-12-21)

## Corpus Check
- 325 files · ~365,797 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .bin 1)

## Summary
- 3366 nodes · 9821 edges · 159 communities (145 shown, 14 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 355 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3f3fef03`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- core/defectos.ts
- sonido.ts
- pase.test.ts
- guardado.ts
- Pila.svelte
- Motor.svelte
- sim_capa2.py
- Escarcha.svelte
- logros.ts
- core/index.ts
- juego.svelte.ts
- strings/index.ts
- Red.svelte
- Instalar.svelte
- txt
- fuego.ts
- infinito.ts
- Opciones.svelte
- ayudaCapas.ts
- sim_capa1.py
- motorPagina.ts
- package.json
- Capas.svelte
- Automatizacion.svelte
- miniPilas.ts
- Tienda.svelte
- Prompts 2 a 11
- balance_capa2.test.ts
- snapshots.mjs
- hitos_fundicion.test.ts
- formulas.ts
- estratosLienzo.ts
- PilaVisual
- Estadisticas.svelte
- math
- bifurcaciones.test.ts
- ComoFunciona.svelte
- ayudas.svelte.ts
- CFG
- Estratos.svelte
- Relicario.svelte
- INDICE.md
- App.svelte
- json
- Fuego
- Lienzo
- CFG2
- relicario.ts
- conexiones.ts
- automatizacion.test.ts
- optica.test.ts
- desglose.ts
- RelicarioResumen.svelte
- sys
- Capa 1 · Bucle, producción y balance
- tick
- relicario.test.ts
- ref_node_path
- EstratosLienzo
- Capa 0 · Interfaz de la Arena
- escalado.test.ts
- Ayuda.svelte
- State
- capturas-itch.mjs
- Beta.svelte
- PopComunidad.svelte
- MotorBifurcaciones.svelte
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- pilaVisual.ts
- Arena
- Distribución: web, PWA, versión, comunidad
- tope.ts
- motorFuego.ts
- ref_node_fs
- capturas-defectos-pila.mjs
- formato
- compilerOptions
- Player
- capturas-temple.mjs
- medir-destellos.mjs
- redCaras.ts
- banda
- MiniPila.svelte
- ref_node_child_process
- capturas-defectos.mjs
- capturas-estratos.mjs
- capturas-motor-ficha.mjs
- capturas-parche.mjs
- medir-capa2.mjs
- mantener.test.ts
- capturas-foco.mjs
- capturas-pwa.mjs
- capturas-rafaga.mjs
- capturas-seleccion.mjs
- medir-estratos.mjs
- produccion
- ayuda
- l10
- Capa 0 · Economía (fórmulas y balance)
- Progreso
- capturas-celular.mjs
- capturas-fundir.mjs
- capturas-motor.mjs
- capturas-visual.mjs
- cursores.mjs
- ref_capa2.py
- capturas-ios-app.mjs
- partida50.mjs
- bot.ts
- pulir
- Histograma.svelte
- apretarNodo
- arco
- Temple.svelte
- escarcha_reliquias.test.ts
- seleccion.test.ts
- rafaga.test.ts
- Avalancha — novedades
- disolver
- mantener
- Jugador
- Avalancha — instrucciones para Claude Code
- costoMejoraLog10
- textos-2.0.py
- iconos.mjs
- mover1
- botones_capa.test.ts
- Temperatura, Motor de Brasas y reparto del calor
- Índice de la documentación
- fraccionAngulo
- entre
- miniPila
- Capa 1 · Defectos
- abierto
- Balance
- Capa 1 · Estratos
- Capa 1 · Red
- Ritmo, balance e implementación
- sectores.ts
- Escalado e Ignición
- Pulido · Calor de la pila, dos temperaturas y Temple
- Pulido · Hitos de Fundición y autocompradores de la Capa 1
- Pulido de la Capa 2 · Principios
- La Red de fuego
- comprobar.sh
- caraReliquia
- Colaborar en Avalancha
- Pulido · Bifurcaciones fuego o hielo
- Pulido · El mapa: cómo se entrelaza todo
- Pulido · Ritmo nuevo (10–12 h activas)
- cristal.ts
- linea
- PiezaOptica.svelte
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- Cómo quedó (fase 3, solo en la beta)
- El Horno y el Vidrio
- README.md

## God Nodes (most connected - your core abstractions)
1. `estadoInicial()` - 99 edges
2. `State` - 95 edges
3. `tick()` - 85 edges
4. `deserializar()` - 77 edges
5. `vitest` - 73 edges
6. `jugar2()` - 70 edges
7. `break_infinity.js` - 68 edges
8. `formato()` - 68 edges
9. `txt` - 56 edges
10. `CFG` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30)` --references--> `play_arena()`  [INFERRED]
  PROGRESO.md → balance/sim_capa1.py
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa1/defectos.md → src/core/compress.ts
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/core/estratos.ts
- `Test de balance (`tests/balance.test.ts`, núcleo real, jugador de 15 s)` --references--> `caudal()`  [INFERRED]
  docs/capa0/economia.md → src/core/formulas.ts
- `Fase 11 (auditoría)` --references--> `densidadFuego()`  [INFERRED]
  docs/capa2/temperatura_motor.md → src/core/fuego.ts

## Import Cycles
- 2-file cycle: `src/core/formulas.ts -> src/core/fuego.ts -> src/core/formulas.ts`
- 2-file cycle: `src/core/estratos.ts -> src/core/fuego.ts -> src/core/estratos.ts`
- 2-file cycle: `src/ui/juego.svelte.ts -> src/ui/resumen.ts -> src/ui/juego.svelte.ts`
- 2-file cycle: `src/ui/ajustes.svelte.ts -> src/ui/sonido.ts -> src/ui/ajustes.svelte.ts`
- 3-file cycle: `src/core/escarcha.ts -> src/core/fuego.ts -> src/core/formulas.ts -> src/core/escarcha.ts`
- 3-file cycle: `src/core/estratos.ts -> src/core/fuego.ts -> src/core/formulas.ts -> src/core/estratos.ts`
- 3-file cycle: `src/core/formulas.ts -> src/core/relicario.ts -> src/core/fuego.ts -> src/core/formulas.ts`
- 3-file cycle: `src/core/formulas.ts -> src/core/fuego.ts -> src/core/hitos.ts -> src/core/formulas.ts`
- 4-file cycle: `src/core/escarcha.ts -> src/core/estratos.ts -> src/core/fuego.ts -> src/core/formulas.ts -> src/core/escarcha.ts`
- 4-file cycle: `src/core/escarcha.ts -> src/core/fuego.ts -> src/core/hitos.ts -> src/core/formulas.ts -> src/core/escarcha.ts`
- 4-file cycle: `src/core/estratos.ts -> src/core/fuego.ts -> src/core/hitos.ts -> src/core/formulas.ts -> src/core/estratos.ts`
- 4-file cycle: `src/core/formulas.ts -> src/core/relicario.ts -> src/core/fuego.ts -> src/core/hitos.ts -> src/core/formulas.ts`
- 5-file cycle: `src/core/escarcha.ts -> src/core/estratos.ts -> src/core/fuego.ts -> src/core/hitos.ts -> src/core/formulas.ts -> src/core/escarcha.ts`

## Communities (159 total, 14 thin omitted)

### Community 0 - "core/defectos.ts"
Cohesion: 0.06
Nodes (92): Carga 1 permanente con Fallas (2026-11-30, beta), Defectos con 5 cargas, En el juego (fase 8, 2026-11-26, solo en la beta), abierto(), baseAnillo(), cargaActual(), cargaHecha(), CARGAS (+84 more)

### Community 1 - "sonido.ts"
Cohesion: 0.06
Nodes (61): BRILLO, C, canvas1080(), cierre(), clamp(), Clip, CLIPS, componer() (+53 more)

### Community 2 - "pase.test.ts"
Cohesion: 0.07
Nodes (44): Puerta de la beta (fase 1B), Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 1, Almacen, codigoValido(), COPIA_ANTES_BETA, entrarBeta() (+36 more)

### Community 3 - "guardado.ts"
Cohesion: 0.05
Nodes (44): Cuándo y cómo, Antes del 2026-11-30, esBifurcacion(), brasasEsquirlaFuego(), redConFuego(), tVieja(), migrarRelicario(), BETA_ABIERTA (+36 more)

### Community 4 - "Pila.svelte"
Cohesion: 0.05
Nodes (53): circulo(), Ctx, marco(), sacarFoto(), Toma, conMarco(), COLORES_DALTONISMO, css() (+45 more)

### Community 5 - "Motor.svelte"
Cohesion: 0.03
Nodes (53): tocarBrasa(), a, ab, ABRE, agarrarLupa(), APERTURA, arrastrando, avisos (+45 more)

### Community 6 - "sim_capa2.py"
Cohesion: 0.06
Nodes (41): ajustar_reparto(), brasas_al_fundir(), cargar_pulido(), chequear(), completo(), comprar(), comprar_esquirlas(), costo_cub() (+33 more)

### Community 7 - "Escarcha.svelte"
Cohesion: 0.08
Nodes (56): enfriandoEf(), costoMejoraEscarcha(), crecerEscarcha(), crecimientoEscarcha(), escarchaActiva(), escarchaEterna(), esquirlasAlRomper(), esquirlasPorSegundo() (+48 more)

### Community 8 - "logros.ts"
Cohesion: 0.05
Nodes (51): ANILLO3, paletaBase(), capasAyuda(), GRANOS, { id }, activa, avisar, CAPAS (+43 more)

### Community 9 - "core/index.ts"
Cohesion: 0.07
Nodes (31): break_infinity.js, vitest, MUTACIONES, LISTA_HITOS, NODOS, ceros(), estadoInicial(), hablado() (+23 more)

### Community 10 - "juego.svelte.ts"
Cohesion: 0.06
Nodes (46): MarcaBeta, escucharInstalacion(), instantanea(), avisoActivo(), uiMs(), anotar(), errores, escucharErrores() (+38 more)

### Community 11 - "strings/index.ts"
Cohesion: 0.06
Nodes (34): Modo ahorro de batería (Ajustes → Juego, `ajustes.bateria`), Reglas vigentes, Rendimiento y batería, Resultado medido (2026-11-23, CPU total vs. antes), svelte, finCapa1(), almacenLocal, AJUSTES (+26 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (47): ABRE_RED, comprarFuegoYa(), ancho, ARG_FUEGO, ARG_HIELO, arrastro, bifurca, caja (+39 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.06
Nodes (43): PWA (`public/manifest.webmanifest`), enApp(), enIframe, esMovil(), EventoInstalar, instalar, leer(), marcarOfrecida() (+35 more)

### Community 14 - "txt"
Cohesion: 0.05
Nodes (40): HITOS_HECHOS, Moneda, Via, txt, BANDA, CUADROS, LETRAS, Notacion (+32 more)

### Community 15 - "fuego.ts"
Cohesion: 0.10
Nodes (43): En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), Cómo quedó el Motor (fase 4, beta), abiertos(), ABRE, avanzarVuelta(), calor(), calorProduccionLog10(), desenrollar() (+35 more)

### Community 16 - "infinito.ts"
Cohesion: 0.10
Nodes (41): Cómo quedó la Ignición (fase 10, solo en la beta), ecoFrio(), templeAlInfinito(), CFG1, Config1, Defecto, defectosCompletos(), enVidrio() (+33 more)

### Community 17 - "Opciones.svelte"
Cohesion: 0.06
Nodes (42): exportar(), aManual(), copiarPartida(), borrarPartida(), entrarALaBeta(), partidaActual(), reemplazarPartida(), volverDeLaBeta() (+34 more)

### Community 18 - "ayudaCapas.ts"
Cohesion: 0.07
Nodes (26): POR_MEMORIA, DEFECTOS_11, NODOS_FUEGO, proximoHito(), en, es, MecTxt, N (+18 more)

### Community 19 - "sim_capa1.py"
Cohesion: 0.08
Nodes (17): addlog(), Arena, costo_arena(), do_shop(), esq_items(), infinity_reward(), pick_relic(), play_arena() (+9 more)

### Community 20 - "motorPagina.ts"
Cohesion: 0.10
Nodes (36): En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), Implementado (fase 8, 2026-12-01), En el juego (2026-12-01), Estado (2026-12-02), cicloCargas(), opticaCargas(), reglaCalor() (+28 more)

### Community 21 - "package.json"
Cohesion: 0.06
Nodes (37): dependencies, break_infinity.js@^2.2.0, @fontsource/space-grotesk@^5.3.0, devDependencies, playwright-core@^1.65.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1, typescript@^7.0.2 (+29 more)

### Community 22 - "Capas.svelte"
Cohesion: 0.07
Nodes (32): desdeFoto(), RADIO_MIN, capaFin, descargar(), hayOferta, motor, PANTALLAS, resumen (+24 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (30): Capa 1 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), Hito, MODOS, Automat, Cantidad, COMPRAS_AUTO (+22 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.08
Nodes (32): leerFotos(), ALTO, ANCHO, anillos(), azar(), cache, celdasLlena(), circulo() (+24 more)

### Community 25 - "Tienda.svelte"
Cohesion: 0.11
Nodes (34): aplicar(), colorDe(), comprar(), comprarMax(), comprarN(), comprarTodo(), costo(), expDe() (+26 more)

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "balance_capa2.test.ts"
Cohesion: 0.11
Nodes (30): Cómo quedó (fase 3, beta), comprimir(), puedeComprimir(), costoMejoraEscarchaLog10(), comprarFuego(), comprarRefrigerante(), costoRefrigerante(), costoRefrigeranteLog10() (+22 more)

### Community 28 - "snapshots.mjs"
Cohesion: 0.08
Nodes (19): adentro, bin, fotos, granos, pila, radio, TAMANOS, calcular() (+11 more)

### Community 29 - "hitos_fundicion.test.ts"
Cohesion: 0.09
Nodes (20): NIVEL_MAX_RED, Pieza, importar(), avanzada(), base, conFuego(), con(), i0 (+12 more)

### Community 30 - "formulas.ts"
Cohesion: 0.15
Nodes (28): Cómo quedó (fase 6, beta), Capa 2 (Fuego, en beta), MutId, cascadaEf(), costoCascada(), costoCaudal(), costoColor(), costoMutacion() (+20 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.10
Nodes (25): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+17 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (28): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+20 more)

### Community 34 - "math"
Cohesion: 0.11
Nodes (8): addlog(), l10(), play(), precio(), quad(), soft(), State, sublog()

### Community 35 - "bifurcaciones.test.ts"
Cohesion: 0.13
Nodes (25): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Fase 9 (beta), abismoHeladoLog10(), Bifurcacion, BIFURCACIONES, cambiarLado(), costoCambio(), densidadHelada() (+17 more)

### Community 36 - "ComoFunciona.svelte"
Cohesion: 0.09
Nodes (26): brilloEscarcha(), entrada(), ACENTO, actual, avalanchas, caja, capa, capa1() (+18 more)

### Community 37 - "ayudas.svelte.ts"
Cohesion: 0.15
Nodes (29): Las liberaciones (se abren en momentos distintos), ultimaCompresion(), umbralLog10(), anillos(), densidad(), densidadRed(), ayudaAnillos(), ayudaComprimir() (+21 more)

### Community 38 - "CFG"
Cohesion: 0.13
Nodes (12): CFG, INFINITO, capicua(), contadoresVacios(), monocromo(), num(), transicion(), Vigia (+4 more)

### Community 39 - "Estratos.svelte"
Cohesion: 0.09
Nodes (27): abierto, AUTOS_ESTRATOS, canvas, colores, conHorno, conNivel(), conPieza(), d (+19 more)

### Community 40 - "Relicario.svelte"
Cohesion: 0.08
Nodes (25): armada, casilleros, celda(), color(), COLORES, conAnimacion(), conocidas, deFuego (+17 more)

### Community 41 - "INDICE.md"
Cohesion: 0.17
Nodes (7): Escarcha eterna (Frío con fuego), Fase 11 (auditoría), Pulido · Defectos con giro, Pulido · Limpieza, Pulido · El Motor: la página de la capa, Pulido · La Óptica (le da salida al Vidrio), Resumen

### Community 42 - "App.svelte"
Cohesion: 0.08
Nodes (22): accion(), alInf, alta, arrastre, comp, conFundir, def, entrando (+14 more)

### Community 43 - "json"
Cohesion: 0.09
Nodes (11): A, caso(), cortar(), Fin, caso(), cortar(), Fin, P_s0() (+3 more)

### Community 46 - "CFG2"
Cohesion: 0.14
Nodes (18): Hecho (2026-11-30, rama `julian/hitos-fundicion`), autoDisponible(), encenderTodo(), CFG2, Config2, Config, Curva, fundir() (+10 more)

### Community 47 - "relicario.ts"
Cohesion: 0.20
Nodes (23): Cómo quedó (fase 7, beta), acomodar(), casilleros(), conFoto(), conRel(), desequipar(), encenderFuego(), equipar() (+15 more)

### Community 48 - "conexiones.ts"
Cohesion: 0.15
Nodes (22): En el código (fase 5, solo en la beta), costoHorno(), costoHornoLog10(), fundirVidrio(), hornoEncendido(), mejorarHorno(), MEJORAS_HORNO, puedeMejorarHorno() (+14 more)

### Community 49 - "automatizacion.test.ts"
Cohesion: 0.10
Nodes (16): autoActivo(), AUTOS, AUTOS_BETA, autocomprar(), toca(), estadoPieza(), AUTOS_BETA, MARCA (+8 more)

### Community 50 - "optica.test.ts"
Cohesion: 0.16
Nodes (19): precioLog10(), frenos(), algunaPieza(), apuntarEspejo(), comprarPieza(), costoOptica(), costoPieza(), ESPEJABLES (+11 more)

### Community 51 - "desglose.ts"
Cohesion: 0.26
Nodes (24): aporteEscarcha(), hayEstratos(), presion(), presionEstrato(), cascadaC(), multAnillos(), multCascada(), multColor() (+16 more)

### Community 52 - "RelicarioResumen.svelte"
Cohesion: 0.09
Nodes (22): efectoNivel(), efectoTipo(), escalon(), ANILLO_8, { tipo, halo = '', centro = '' }, efecto(), grado(), totales (+14 more)

### Community 53 - "sys"
Cohesion: 0.10
Nodes (5): curva(), probe(), snapshots(), run(), setp()

### Community 54 - "Capa 1 · Bucle, producción y balance"
Cohesion: 0.11
Nodes (14): Capa 0 · Compresión e Infinito, Compresión, Bucle, Capa 1 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa1.py --robustez`), Ganchos para la Capa 2, Problemas a evitar, Producción completa (+6 more)

### Community 55 - "tick"
Cohesion: 0.16
Nodes (14): Infinito, congelada(), enInfinito(), infinito(), disponibles(), tick(), campoInvalido(), COPIA_CADA_MS (+6 more)

### Community 56 - "relicario.test.ts"
Cohesion: 0.16
Nodes (19): Fusión, Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), devolverPulido(), elegir(), fusionables(), fusionar(), fusionarSolas() (+11 more)

### Community 57 - "ref_node_path"
Cohesion: 0.11
Nodes (16): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+8 more)

### Community 58 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 59 - "Capa 0 · Interfaz de la Arena"
Cohesion: 0.10
Nodes (18): Capa 0 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Logros, Revelado progresivo (`revelado` en config), Tienda (+10 more)

### Community 60 - "escalado.test.ts"
Cohesion: 0.14
Nodes (18): Cómo quedó el Escalado (fase 9, solo en la beta), Pulido · Las Brasas, de nuevo, brasasAlFundir(), comprarEsquirla(), COMPRAS_ESQUIRLAS, costoEsquirla(), costoEsquirlaNivel(), frenoCristales() (+10 more)

### Community 61 - "Ayuda.svelte"
Cohesion: 0.15
Nodes (19): Guías, a, anillo, caja, cerrar(), clave, rotulo, t (+11 more)

### Community 62 - "State"
Cohesion: 0.18
Nodes (17): Progreso fuera de línea (las dos capas), Ausencia, fueraDeLinea(), fueraDeLineaPasos(), State, contarAvalancha(), Corrida, historialVacio() (+9 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "Beta.svelte"
Cohesion: 0.14
Nodes (12): DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, abierta, alCuerpo(), codigo (+4 more)

### Community 65 - "PopComunidad.svelte"
Cohesion: 0.24
Nodes (14): AvisoComunidad, avisoVacio(), CADA_S, contar(), leerAviso(), mostrado(), seg(), toca() (+6 more)

### Community 66 - "MotorBifurcaciones.svelte"
Cohesion: 0.15
Nodes (14): Destino, dice, Enlace, lados, lugar(), nombre(), { pantalla }, tip() (+6 more)

### Community 67 - "capturas-limpieza.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), limpiar() (+7 more)

### Community 68 - "capturas-motor-pagina.mjs"
Cohesion: 0.19
Nodes (15): cdp(), edge, errores, espera(), ev(), foto(), fps(), motor() (+7 more)

### Community 69 - "pilaVisual.ts"
Cohesion: 0.15
Nodes (14): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, Escena, COLORES_PILA (+6 more)

### Community 70 - "Arena"
Cohesion: 0.17
Nodes (4): Arena, costo(), efectivo(), extra()

### Community 71 - "Distribución: web, PWA, versión, comunidad"
Cohesion: 0.13
Nodes (10): Capa 0 · La pila (física y pila visual), Dibujo, Física real que sostiene la economía, Pila visual, Arquitectura, Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad (+2 more)

### Community 72 - "tope.ts"
Cohesion: 0.20
Nodes (13): Antes de empezar: migración de partidas, Cómo quedó (fase 1A, para todos, sin la marca de beta), ESTRATOS, MejoraEstrato, costoRed(), cristalesDe(), conEst(), Est (+5 more)

### Community 73 - "motorFuego.ts"
Cohesion: 0.18
Nodes (11): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), ABRE, AMIN, CERRADA, ciclo(), CIERRA, crearFuegoGL(), Cuadro (+3 more)

### Community 74 - "ref_node_fs"
Cohesion: 0.16
Nodes (10): TIPOS, cdp(), edge, errores, espera(), ev(), medir(), [modo, origen, archivo, out = '.', ahorro = 'normal'] (+2 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "formato"
Cohesion: 0.20
Nodes (15): esq(), abrePieza(), costoTexto(), cuesta(), tipAporte(), vale(), binario(), cientifica() (+7 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals, noUnusedParameters (+7 more)

### Community 79 - "capturas-temple.mjs"
Cohesion: 0.18
Nodes (12): cdp(), edge, errores, ev(), foto(), fps(), pend, perfil (+4 more)

### Community 80 - "medir-destellos.mjs"
Cohesion: 0.15
Nodes (12): cdp(), cuadros, edge, errores, ESCENARIOS, ev(), pend, perfil (+4 more)

### Community 81 - "redCaras.ts"
Cohesion: 0.25
Nodes (14): vecinos(), cache, cara(), EMBLEMA, fuera(), h(), mezcla(), pila() (+6 more)

### Community 82 - "banda"
Cohesion: 0.24
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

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

### Community 89 - "medir-capa2.mjs"
Cohesion: 0.21
Nodes (12): cdp(), cuadros(), edge, errores, espera(), ev(), limpiar(), pant() (+4 more)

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

### Community 95 - "medir-estratos.mjs"
Cohesion: 0.24
Nodes (12): capa(), cdp(), edge, errores, espera(), ev(), foto(), fps() (+4 more)

### Community 96 - "produccion"
Cohesion: 0.21
Nodes (11): empuje(), factorCaudal(), caudal(), energiaPorGrano(), produccion(), punado(), velocidadEstrato(), base (+3 more)

### Community 97 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 98 - "l10"
Cohesion: 0.18
Nodes (5): l10(), sin_color(), calor_pila(), pico_objetivo(), tick()

### Community 99 - "Capa 0 · Economía (fórmulas y balance)"
Cohesion: 0.17
Nodes (12): Anillos (Expansión), Autocompradores, Capa 0 · Economía (fórmulas y balance), Cascada (desde la Compresión 2), Caudal, Colores, Duración objetivo (medida con `python balance/sim.py`), Mutaciones (5 compresiones y haber llegado a 1e120) (+4 more)

### Community 100 - "Progreso"
Cohesion: 0.17
Nodes (10): Antes, Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa2.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos, Progreso (+2 more)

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

### Community 106 - "ref_capa2.py"
Cohesion: 0.18
Nodes (4): AS, caliente(), P, PH

### Community 107 - "capturas-ios-app.mjs"
Cohesion: 0.24
Nodes (9): [app, out], c(), clic(), edge, errores, ev(), foto(), pend (+1 more)

### Community 108 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 109 - "bot.ts"
Cohesion: 0.40
Nodes (10): abrirEstrato(), costoAbrir(), costoAbrirLog10(), puedeAbrir(), comprarRed(), comprarRedSolo(), c(), costoRedLog10() (+2 more)

### Community 110 - "pulir"
Cohesion: 0.29
Nodes (11): costoPulido(), costoPulidoLog10(), equipadas(), mejorNivel(), pieza(), puedePulir(), pulir(), pulirSel() (+3 more)

### Community 111 - "Histograma.svelte"
Cohesion: 0.18
Nodes (7): POR_DECADA, AV, { avalanchas }, casillas, recta, xMax, yMax

### Community 112 - "apretarNodo"
Cohesion: 0.29
Nodes (7): apretarNodo(), cortar(), down(), move(), otro(), paso(), suelta()

### Community 113 - "arco"
Cohesion: 0.24
Nodes (11): anchos, ang(), arco(), arcos, azar(), bordes, dovelas, hojas (+3 more)

### Community 114 - "Temple.svelte"
Cohesion: 0.18
Nodes (9): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+1 more)

### Community 115 - "escarcha_reliquias.test.ts"
Cohesion: 0.22
Nodes (6): caliente(), conFuego(), desde(), i0, MARCA, Ref

### Community 116 - "seleccion.test.ts"
Cohesion: 0.29
Nodes (4): gota(), mezcla(), SALTO_MS, Seleccion

### Community 117 - "rafaga.test.ts"
Cohesion: 0.31
Nodes (5): CICLO_MS, Rafaga, SEGUIDA_MS, Vista, comprimir()

### Community 118 - "Avalancha — novedades"
Cohesion: 0.22
Nodes (8): 2026-11-19 · mini parche antes de publicar, 2026-11-19 · versión de prueba del aviso, 2026-11-20 · instalar como app, 2026-11-20 · versión 1.0 (fin de la Capa 1), 2026-11-23 · progreso fuera de línea, 2026-11-23 · rendimiento y batería, 2026-11-25 · Escarcha con Punto de ruptura, Avalancha — novedades

### Community 119 - "disolver"
Cohesion: 0.22
Nodes (9): Capa 1 · Relicario de Cristal, Cómo se ve, Elección, Inventario, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), disolver(), esquirlasDisolver() (+1 more)

### Community 120 - "mantener"
Cohesion: 0.36
Nodes (5): mantener(), cortar(), down(), move(), paso()

### Community 122 - "Avalancha — instrucciones para Claude Code"
Cohesion: 0.25
Nodes (7): Avalancha — instrucciones para Claude Code, Capa 2, Comandos (en esta máquina es `python`, no `python3`), Cómo leer la documentación, Mapa, Reglas de trabajo, Skills del proyecto (`.claude/skills/`)

### Community 123 - "costoMejoraLog10"
Cohesion: 0.36
Nodes (8): Automatización (de todo el juego), Panel, Qué se desbloquea, costoMejora(), costoMejoraLog10(), mejorarEstrato(), mejorarEstratosSolo(), puedeMejorar()

### Community 124 - "textos-2.0.py"
Cohesion: 0.43
Nodes (3): caja(), md(), notas()

### Community 125 - "iconos.mjs"
Cohesion: 0.29
Nodes (6): cdp(), edge, ev(), ICONOS, pend, ws

### Community 126 - "mover1"
Cohesion: 0.36
Nodes (8): aDibujo(), bajar(), distancia(), lim(), mover(), mover1(), rueda(), zoomA()

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA2, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.29
Nodes (7): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 129 - "Índice de la documentación"
Cohesion: 0.29
Nodes (7): Capa 0 · Arena, Capa 1 · Cristalización, Capa 2 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md), Capa 2 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero), General, No leer salvo pedido, Índice de la documentación

### Community 130 - "fraccionAngulo"
Cohesion: 0.29
Nodes (6): fraccionAngulo(), fraccion(), lupaA(), masCerca(), soltarLupa(), teclaLupa()

### Community 131 - "entre"
Cohesion: 0.33
Nodes (6): ambar(), elegirSola(), inventarioLleno(), tipoAutomatico(), entre(), marca()

### Community 132 - "miniPila"
Cohesion: 0.38
Nodes (5): miniPila(), entrar(), paso(), quieta(), salir()

### Community 133 - "Capa 1 · Defectos"
Cohesion: 0.33
Nodes (5): Abandono y reintento, Capa 1 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales

### Community 134 - "abierto"
Cohesion: 0.53
Nodes (6): abierto(), anillo(), escarchaAbierta(), bajoHielo(), oculto(), vistas

### Community 135 - "Balance"
Cohesion: 0.40
Nodes (4): Balance, Fixtures de referencia (regenerar si cambia la fórmula), Metas de Defectos, Verificar

### Community 136 - "Capa 1 · Estratos"
Cohesion: 0.40
Nodes (5): Capa 1 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 137 - "Capa 1 · Red"
Cohesion: 0.40
Nodes (5): Capa 1 · Red, Costos (log10 de Cristales), Cómo se ve, Forma, Nodos

### Community 138 - "Ritmo, balance e implementación"
Cohesion: 0.40
Nodes (5): Calibración (`python balance/sim_capa2.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 139 - "sectores.ts"
Cohesion: 0.70
Nodes (3): COLOR_SECTOR, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 140 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 2)

### Community 141 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.50
Nodes (4): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple

### Community 142 - "Pulido · Hitos de Fundición y autocompradores de la Capa 1"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 1

### Community 143 - "Pulido de la Capa 2 · Principios"
Cohesion: 0.50
Nodes (3): Los 7 principios, Pulido de la Capa 2 · Principios, Reglas al implementar

### Community 144 - "La Red de fuego"
Cohesion: 0.50
Nodes (4): Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 148 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

### Community 149 - "Pulido · El mapa: cómo se entrelaza todo"
Cohesion: 0.67
Nodes (3): Cada recurso: de dónde sale y a dónde va, El ciclo de una vuelta, Pulido · El mapa: cómo se entrelaza todo

### Community 150 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.67
Nodes (3): Calibración (2026-11-30, `python balance/sim_capa2.py`), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 152 - "linea"
Cohesion: 0.67
Nodes (3): ex(), ey(), linea

## Knowledge Gaps
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `core/defectos.ts`, `sonido.ts`, `pase.test.ts`, `guardado.ts`, `Pila.svelte`, `logros.ts`, `strings/index.ts`, `fuego.ts`, `ayudaCapas.ts`, `motorPagina.ts`, `package.json`, `Automatizacion.svelte`, `miniPilas.ts`, `balance_capa2.test.ts`, `snapshots.mjs`, `hitos_fundicion.test.ts`, `formulas.ts`, `estratosLienzo.ts`, `bifurcaciones.test.ts`, `CFG`, `conexiones.ts`, `automatizacion.test.ts`, `optica.test.ts`, `tick`, `relicario.test.ts`, `escalado.test.ts`, `State`, `PopComunidad.svelte`, `pilaVisual.ts`, `motorFuego.ts`, `ref_node_child_process`, `mantener.test.ts`, `produccion`, `escarcha_reliquias.test.ts`, `seleccion.test.ts`, `rafaga.test.ts`, `botones_capa.test.ts`, `sectores.ts`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Should `core/defectos.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05627705627705628 - nodes in this community are weakly interconnected._
- **Why does `Qué se desbloquea` connect `costoMejoraLog10` to `sim_capa1.py`, `CFG2`, `bot.ts`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `sonido.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.056338028169014086 - nodes in this community are weakly interconnected._
- **Why does `do_shop()` connect `sim_capa1.py` to `costoMejoraLog10`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `pase.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06845238095238096 - nodes in this community are weakly interconnected._
- **Should `guardado.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05406746031746032 - nodes in this community are weakly interconnected._