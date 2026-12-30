# Graph Report - Avalancha  (2026-12-30)

## Corpus Check
- 491 files · ~555,884 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .bin 5, (none) 3)

## Summary
- 5158 nodes · 15467 edges · 183 communities (167 shown, 16 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 492 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `340b0dba`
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
- ParedEstrella.svelte
- renumerar.py
- juego.svelte.ts
- state.ts
- Red.svelte
- Instalar.svelte
- Elementos.svelte
- Tabla.svelte
- CFG4
- PilaVisual
- Cabecera.svelte
- play
- pantallas/Colapso.svelte
- autoDisponible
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
- infinito.ts
- historial.ts
- gl.ts
- Planetas.svelte
- Lienzo
- linea_base.test.ts
- Pila.svelte
- json
- sonido.ts
- Player
- ayudaCapas.ts
- ritmo_balance.md
- grillas.ts
- Arena
- capturas-cinematicas.mjs
- Opciones.svelte
- capa3/fuego.ts
- Tienda.svelte
- canal
- bot3.ts
- nebulosa.ts
- Escalado e Ignición
- Relicario.svelte
- Paneles.svelte
- guardado.ts
- pilaVisual.ts
- RelicarioResumen.svelte
- capturas-itch.mjs
- compresion.md
- banda
- snapshots.mjs
- capturas-limpieza.mjs
- capturas-motor-pagina.mjs
- Cómo quedó el Motor (fase 4, beta)
- motorFuego.ts
- package.json
- src/main.ts
- medir-estratos.mjs
- ref_node_fs
- capturas-defectos-pila.mjs
- fotos.ts
- compilerOptions
- reinicios.ts
- capturas-temple.mjs
- medir-destellos.mjs
- redCaras.ts
- quieto
- MiniPila.svelte
- ref_node_child_process
- capturas-defectos.mjs
- capturas-estratos.mjs
- capturas-motor-ficha.mjs
- capturas-parche.mjs
- core/index.ts
- hitos_fundicion.test.ts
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
- probe.py
- capturas-fundir.mjs
- mantener
- esBeta
- cursores.mjs
- Capa 2 · Estratos
- capturas-visual.mjs
- equiparMejores
- Pulido · Ritmo nuevo (10–12 h activas)
- capa4_criticalidad.test.ts
- Progreso
- ComoFunciona.svelte
- capturas-pulido.mjs
- capturas-celular.mjs
- ayuda
- .vestir
- elegir
- Avalancha — novedades
- Rendimiento y batería
- arco
- capturas-ios-app.mjs
- Capa 2 · Escarcha
- deserializar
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
- PilaGeo
- Balance
- Entrada y Colapso
- capturas-motor.mjs
- Capas.svelte
- partida50.mjs
- medir-rendimiento.mjs
- Ritmo, balance e implementación
- defectos_cargas.md
- color.ts
- PopComunidad.svelte
- comprobar.sh
- relicarioFuego
- Colaborar en Avalancha
- espacio_tiempo.md
- formato
- Temperatura, Motor de Brasas y reparto del calor
- cristal.ts
- escarcha_reliquias.test.ts
- estratos.worker.ts
- publicar-pages/SKILL.md
- zip-itch/SKILL.md
- recompensas.test.ts
- README.md
- formulas.ts
- Capa 2 · Bucle, producción y balance
- pulido/mapa.md
- capturas-capa2.mjs
- Criticalidad.svelte
- Pulido · Calor de la pila, dos temperaturas y Temple
- Pulido · Hitos de Fundición y autocompradores de la Capa 2
- sectores.ts
- Capa 1 · La pila (física y pila visual)
- La Red de fuego
- Nucleosíntesis: la tabla periódica
- Pulido · Bifurcaciones fuego o hielo
- Estilo: visual, sonido, accesibilidad y textos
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
- `Debug (solo `import.meta.env.DEV`)` --references--> `rodar()`  [INFERRED]
  docs/capa1/interfaz.md → src/ui/juego.svelte.ts
- `Reglas generales` --references--> `puedeComprimir()`  [INFERRED]
  docs/capa2/defectos.md → src/capas/capa1/compress.ts
- `Fase 10: test de balance de punta a punta (tabla final)` --references--> `puedeAbrir()`  [INFERRED]
  PROGRESO.md → src/capas/capa2/estratos.ts
- `Qué es` --references--> `finCapa2()`  [INFERRED]
  docs/capa2/bucle_y_balance.md → src/capas/capa2/infinito.ts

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

## Communities (183 total, 16 thin omitted)

### Community 0 - "sim_capa4.py"
Cohesion: 0.04
Nodes (58): addlog(), ablandar(), acierto(), acomodar(), avanzar_gigantes(), avanzar_oscura(), bot_anti(), bot_vacio() (+50 more)

### Community 1 - "pantallas/Vacio.svelte"
Cohesion: 0.04
Nodes (87): redConFuego(), altoLista, altoPanel, altoPi, bajo, comprar(), cruzar(), dentro (+79 more)

### Community 2 - "Espacio.svelte"
Cohesion: 0.05
Nodes (59): pulso, MejoraEspacio, avanzarEspacio(), costoEspacio(), hayMejoraEspacio(), mejorarEspacio(), MEJORAS_ESPACIO, puedeEspacio() (+51 more)

### Community 3 - "Espacio.svelte"
Cohesion: 0.09
Nodes (21): A, EJ, foto, g(), gana, H, largo(), MARCAS (+13 more)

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
Nodes (84): En el juego (fase 8, 2026-11-26, solo en la beta), baseAnillo(), cargaActual(), cargaHecha(), CARGAS, cargasAbiertas(), cargasCompletas(), cascadaCExtra() (+76 more)

### Community 8 - "ParedEstrella.svelte"
Cohesion: 0.10
Nodes (25): proximamente(), SISTEMAS, elegir(), TODOS, { de }, deFamilia(), ICONO, { ver } (+17 more)

### Community 9 - "renumerar.py"
Cohesion: 0.11
Nodes (5): bare(), cfg(), caja(), md(), notas()

### Community 10 - "juego.svelte.ts"
Cohesion: 0.04
Nodes (62): Reglas vigentes, entrar(), ignicion(), entrarCapa4(), MarcaBeta, avisoActivo(), uiMs(), abandonarDefectoYa() (+54 more)

### Community 11 - "state.ts"
Cohesion: 0.09
Nodes (37): Progreso fuera de línea (las dos capas), Hecho (2026-11-30, rama `julian/hitos-fundicion`), umbralDe(), Config1, Curva, MutId, Ausencia, eficienciaFuera() (+29 more)

### Community 12 - "Red.svelte"
Cohesion: 0.04
Nodes (60): aDibujo(), ancho, ARG_ESTELAR, ARG_FUEGO, ARG_HIELO, argEstelar(), arrastro, bajar() (+52 more)

### Community 13 - "Instalar.svelte"
Cohesion: 0.06
Nodes (40): Aviso de versión nueva (`src/version.svelte.ts`), Comunidad y estadísticas, Distribución: web, PWA, versión, comunidad, Dónde está, itch.io: detalles técnicos, PWA (`public/manifest.webmanifest`), urlConPase(), enApp() (+32 more)

### Community 14 - "Elementos.svelte"
Cohesion: 0.04
Nodes (51): efectoCompra(), tipCompra(), x10(), efecto(), acercar(), anchoTira, arrastrar(), arrastro (+43 more)

### Community 15 - "Tabla.svelte"
Cohesion: 0.09
Nodes (23): CAPAS, HERRAMIENTAS, m, paso, PESTANAS, T, e, ELEMENTOS (+15 more)

### Community 16 - "CFG4"
Cohesion: 0.05
Nodes (64): autoActivo(), CFG4, apuntar(), avanzarOscura(), conOscura(), mediciones(), MEJORAS_EXPANSION, MEJORAS_OSCURA (+56 more)

### Community 17 - "PilaVisual"
Cohesion: 0.06
Nodes (5): Dibujo, radioTope(), Respuesta, PilaVisual, celdasLlena()

### Community 18 - "Cabecera.svelte"
Cohesion: 0.06
Nodes (42): antiarenaSola(), brasasRebobinar(), hayAntiarena(), implosionar(), MEJORAS_ANTIARENA, puedeImplosionar(), puedeRebobinar(), rebobinar() (+34 more)

### Community 19 - "play"
Cohesion: 0.08
Nodes (13): caso(), cortar(), Fin, P_s0(), addlog(), l10(), play(), precio() (+5 more)

### Community 20 - "pantallas/Colapso.svelte"
Cohesion: 0.05
Nodes (44): CANALES, A, abierta, alto, altoPie, ANCHO, bajo, brillo (+36 more)

### Community 21 - "autoDisponible"
Cohesion: 0.09
Nodes (20): Automatización (de todo el juego), Panel, Qué se desbloquea, autoDisponible(), encenderTodo(), autocomprar(), dec(), plano() (+12 more)

### Community 22 - "clips.ts"
Cohesion: 0.07
Nodes (28): en, es, MecTxt, N, NodoTxt, BRILLO, C, canvas1080() (+20 more)

### Community 23 - "Automatizacion.svelte"
Cohesion: 0.06
Nodes (34): Capa 2 · Cristales e Infinito, Cuándo hacer Infinito, Infinito automático (Memoria nv4), MODOS, Hito, Automat, AUTOS_BETA, Cantidad (+26 more)

### Community 24 - "miniPilas.ts"
Cohesion: 0.08
Nodes (36): ALTO, ANCHO, anillos(), azar(), cache, circulo(), cola, dibujar() (+28 more)

### Community 25 - "Vigia"
Cohesion: 0.23
Nodes (3): capicua(), num(), Vigia

### Community 26 - "Prompts 2 a 11"
Cohesion: 0.06
Nodes (34): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), 4. Las Brasas, de nuevo, Avalancha — Pulido de la Capa 2, Bifurcaciones: fuego o hielo, Cada recurso: de dónde sale y a dónde va, Defectos con giro (+26 more)

### Community 27 - "Escarcha.svelte"
Cohesion: 0.06
Nodes (57): DEFECTOS_11, costoMejoraEscarcha(), costoMejoraEscarchaLog10(), crecerEscarcha(), crecimientoEscarcha(), deshielo(), escarchaActiva(), esquirlasPorSegundo() (+49 more)

### Community 28 - "EstratosLienzo"
Cohesion: 0.16
Nodes (4): Banda, EstratosLienzo, caja(), rgb()

### Community 29 - "Estrella"
Cohesion: 0.06
Nodes (5): estrella(), espacio_nuevo(), estira(), Estrella, materia()

### Community 30 - "comunidad.ts"
Cohesion: 0.13
Nodes (16): finCapa2(), APOYAR, DISCORD, GOATCOUNTER, ITCH, MAIL, SITIO, { onclick, apoyar = false } (+8 more)

### Community 31 - "estratosLienzo.ts"
Cohesion: 0.12
Nodes (21): ALTO, ANCHO, BANDAS, FONDO, HORNO, PARED, PORO, ROCA (+13 more)

### Community 32 - "App.svelte"
Cohesion: 0.04
Nodes (65): sacarFoto(), alCuerpo(), { arena = false }, confirmar(), descargar(), fundir(), preguntar, primera (+57 more)

### Community 33 - "Estadisticas.svelte"
Cohesion: 0.06
Nodes (33): FUENTES_V, abiertos, activa, ahoraMs, area, COLOR, COLOR_V, contadas (+25 more)

### Community 34 - "Debug.svelte"
Cohesion: 0.07
Nodes (49): colapsar(), colapsoAutoListo(), compresionNucleo(), masaAlColapsar(), masaColapso(), proximoColapso(), puedeColapsar(), tNucleo() (+41 more)

### Community 36 - "infinito.ts"
Cohesion: 0.16
Nodes (26): ultimaCompresion(), infinitoRoto(), conReintento(), defectosCompletos(), esquirlasAlRomper(), abandonarDefecto(), blando(), cerrarInfinito() (+18 more)

### Community 37 - "historial.ts"
Cohesion: 0.24
Nodes (13): contarAvalancha(), Corrida, Historial, historialVacio(), limpiarHistorial(), log10E(), MAX_CORRIDAS, muestraAvalancha() (+5 more)

### Community 38 - "gl.ts"
Cohesion: 0.12
Nodes (24): nube, luz(), ONDA_S, calentar(), compilar(), COMUN, escena(), PANTALLA (+16 more)

### Community 39 - "Planetas.svelte"
Cohesion: 0.03
Nodes (84): polvo(), alcance, alineacion(), w(), alto, ang, arrastra, arrastrar() (+76 more)

### Community 41 - "linea_base.test.ts"
Cohesion: 0.09
Nodes (23): POR_MEMORIA, entrarDefecto(), MEJORAS_HORNO, NODOS_FUEGO, Entrada, MECANICAS, DEL_JUEGO, todo() (+15 more)

### Community 42 - "Pila.svelte"
Cohesion: 0.05
Nodes (51): Fuego, placas y vibración en WebGL2 (2026-11-29, solo con la marca de beta), bajar(), cajaAlto, cajaAncho, colorLluvia, comp, cuadro(), dedos (+43 more)

### Community 43 - "json"
Cohesion: 0.05
Nodes (29): AS, caliente(), P, PH, A, caso(), cortar(), Fin (+21 more)

### Community 44 - "sonido.ts"
Cohesion: 0.11
Nodes (39): Capa 1 · Compresión e Infinito, Compresión, Infinito, comprar(), encender(), comprarFuegoYa(), crearAtenuador(), crearLimite() (+31 more)

### Community 45 - "Player"
Cohesion: 0.08
Nodes (5): bonos(), Bonos, por(), Player, Fuego

### Community 46 - "ayudaCapas.ts"
Cohesion: 0.11
Nodes (14): proximoHito(), exp(), empuje(), canalCon(), fuentesCanal(), masaLog10(), d(), e() (+6 more)

### Community 47 - "ritmo_balance.md"
Cohesion: 0.40
Nodes (5): Calibración (`python balance/sim_capa3.py`, jugador que revisa cada 15 s), Plan de implementación (orden), Reglas de balance, Ritmo, balance e implementación, Ritmo objetivo (10–12 h activas)

### Community 48 - "grillas.ts"
Cohesion: 0.14
Nodes (19): celdaEn(), celdaRadial(), DIAG, donde(), duena(), enAnillo(), GEOMETRIAS, giroAnillo() (+11 more)

### Community 49 - "Arena"
Cohesion: 0.08
Nodes (8): Arena, costo_arena(), quad(), sublog(), Arena, costo(), efectivo(), extra()

### Community 50 - "capturas-cinematicas.mjs"
Cohesion: 0.12
Nodes (8): fallas, [out = 'capturas/pulido/f3', n = 'pc'], url, vite, [donde = 'local', modos = 'normal', solo], MODOS, PANTALLAS, REAL

### Community 51 - "Opciones.svelte"
Cohesion: 0.03
Nodes (103): ANILLO3, brillo, { lista, ver }, Pide, ESCENAS, COLORES_DALTONISMO, EFECTOS, FONDOS (+95 more)

### Community 52 - "capa3/fuego.ts"
Cohesion: 0.06
Nodes (96): Cómo quedó el Escalado (fase 9, solo en la beta), Cómo quedó (fase 3, solo en la beta), En el código (fase 5, solo en la beta), Pulido · Las Brasas, de nuevo, En el juego (fase 4, 2026-11-30), En el juego (fase 5, 2026-12-01), En el juego (2026-12-01), Cómo quedó (fase 3, beta) (+88 more)

### Community 53 - "Tienda.svelte"
Cohesion: 0.10
Nodes (21): abierta(), automatica(), cerrada, claveAuto(), enTienda, filas, items, Modo (+13 more)

### Community 54 - "canal"
Cohesion: 0.16
Nodes (20): esBifurcacion(), brasasEsquirlaFuego(), tVieja(), espera(), canal(), conGravedad(), Plano, deDec() (+12 more)

### Community 55 - "bot3.ts"
Cohesion: 0.04
Nodes (81): Implementado (fase 8, 2026-12-01), En el juego (2026-12-01, rama `julian/optica` = `motor-pagina` + esto, beta), opticaCargas(), lleno(), abierto, abrePieza(), AUTOS_ESTRATOS, canvas (+73 more)

### Community 56 - "nebulosa.ts"
Cohesion: 0.19
Nodes (21): CompraNebulosa, comprarNebulosa(), costoNebulosaLog10(), crecerNebulosa(), esPieza(), hayNebulosa(), hayTelescopio(), MEJORAS_NEBULOSA (+13 more)

### Community 57 - "Escalado e Ignición"
Cohesion: 0.50
Nodes (4): Escalado después de la primera Fundición, Escalado e Ignición, Fase 11 (auditoría), Ignición (5.778 K, el fin de la Capa 3)

### Community 58 - "Relicario.svelte"
Cohesion: 0.08
Nodes (29): armada, casilleros, celda(), COLORES, conAnimacion(), conocidas, deFuego, destino (+21 more)

### Community 59 - "Paneles.svelte"
Cohesion: 0.11
Nodes (14): caraReliquia(), pintar(), ANILLO_8, { tipo, halo = '', centro = '' }, abierto, afuera(), cerrar(), crecio() (+6 more)

### Community 60 - "guardado.ts"
Cohesion: 0.06
Nodes (62): Puerta de la beta (fase 1B), campoInvalido(), Almacen, BETA_ABIERTA, codigoValido(), entrarBeta(), hashCodigo(), leerAntesDeBeta() (+54 more)

### Community 61 - "pilaVisual.ts"
Cohesion: 0.17
Nodes (11): BRASA_S, ESTELA_S, FONDO, FRAG_PANTALLA, SKIN_DEFECTO, Uniformes, Toma, ALTURA_DE_COLOR (+3 more)

### Community 62 - "RelicarioResumen.svelte"
Cohesion: 0.10
Nodes (23): color(), efecto(), grado(), totales, color(), COLORES, filas, grado() (+15 more)

### Community 63 - "capturas-itch.mjs"
Cohesion: 0.19
Nodes (17): cargar(), cdp(), clip, crudas, [dev, prod, out], edge, entrar(), errores (+9 more)

### Community 64 - "compresion.md"
Cohesion: 0.11
Nodes (11): Abandono y reintento, Capa 2 · Defectos, Cómo se calibraron las metas, Cómo se ve, Reglas generales, Capa 2 · Red, Costos (log10 de Cristales), Cómo se ve (+3 more)

### Community 65 - "banda"
Cohesion: 0.22
Nodes (5): armarMuro(), banda(), capacidad(), Embudo, esPoro()

### Community 66 - "snapshots.mjs"
Cohesion: 0.09
Nodes (21): adentro, bin, fotos, granos, pila, radio, TAMANOS, U_GEO (+13 more)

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
Nodes (46): playwright-core, errores, tomas, [url = 'http://localhost:5173', out = 'capturas/capa4_arte'], fallas, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_criticalidad', solo], fallas (+38 more)

### Community 75 - "capturas-defectos-pila.mjs"
Cohesion: 0.19
Nodes (14): cdp(), DEFECTOS, edge, errores, espera(), estado(), ev(), foto() (+6 more)

### Community 76 - "fotos.ts"
Cohesion: 0.09
Nodes (14): correr(), DIAG, GEO, hex(), radial(), RECTOS, xy(), bajadas (+6 more)

### Community 77 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, noUnusedLocals (+8 more)

### Community 78 - "reinicios.ts"
Cohesion: 0.17
Nodes (13): 1. Mapa, 3. Objetivo, 4. Cómo se verifica, Arquitectura: mapa, deuda y objetivo, Capa, CAPAS, Clave, NUCLEO (+5 more)

### Community 79 - "capturas-temple.mjs"
Cohesion: 0.18
Nodes (12): cdp(), edge, errores, ev(), foto(), fps(), pend, perfil (+4 more)

### Community 80 - "medir-destellos.mjs"
Cohesion: 0.15
Nodes (12): cdp(), cuadros, edge, errores, ESCENARIOS, ev(), pend, perfil (+4 more)

### Community 81 - "redCaras.ts"
Cohesion: 0.23
Nodes (15): brasas, lineas, ramas, vecinos(), cache, cara(), EMBLEMA, fuera() (+7 more)

### Community 82 - "quieto"
Cohesion: 0.13
Nodes (16): { cine = false }, corte, foto, H, pintar, placa(), PLACAS, R (+8 more)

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

### Community 89 - "core/index.ts"
Cohesion: 0.05
Nodes (65): 2. Deuda conocida (por gravedad), Receta: agregar una capa (Capa N), break_infinity.js, vitest, CFG1, INFINITO, CFG2, infinito() (+57 more)

### Community 90 - "hitos_fundicion.test.ts"
Cohesion: 0.10
Nodes (14): NIVEL_MAX_RED, HITOS, LISTA_HITOS, C2, chequear(), Partida2, PU, con() (+6 more)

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
Cohesion: 0.09
Nodes (23): { chico = false }, enf, f, modo(), n2(), puede, s, teq (+15 more)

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

### Community 101 - "probe.py"
Cohesion: 0.32
Nodes (3): curva(), probe(), snapshots()

### Community 102 - "capturas-fundir.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medir(), pend, [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] (+1 more)

### Community 103 - "mantener"
Cohesion: 0.15
Nodes (14): 2026-11-30, compraGrande(), DOBLE_MS, espera(), mantener(), cortar(), down(), move() (+6 more)

### Community 104 - "esBeta"
Cohesion: 0.10
Nodes (19): Avalancha — instrucciones para Claude Code, Comandos (en esta máquina es `python`, no `python3`), Cómo ubicarte (ahorrá créditos), Dónde está cada cosa, graphify, Reglas, Los 7 principios, Pulido de la Capa 3 · Principios (+11 more)

### Community 105 - "cursores.mjs"
Cohesion: 0.18
Nodes (9): archivo, BRILLO, edge, MATERIALES, pend, perfil, piezas, svg() (+1 more)

### Community 106 - "Capa 2 · Estratos"
Cohesion: 0.33
Nodes (5): Capa 2 · Estratos, Compras (log10 de Cristales, redondeado), Fórmulas (por segundo de Arena; quietos en el Defecto Vidrio), Qué son, Vista: el embudo 2D

### Community 107 - "capturas-visual.mjs"
Cohesion: 0.21
Nodes (9): cdp(), edge, errores, ev(), foto(), medidas(), pend, [url, out] (+1 more)

### Community 108 - "equiparMejores"
Cohesion: 0.22
Nodes (18): Fusión, Relicario de fuego (Engarces con fuego), Hecho (2026-12-01, rama `julian/pulido-limpieza`), tomar(), devolverPulido(), elegir(), equiparMejores(), fusionables() (+10 more)

### Community 109 - "Pulido · Ritmo nuevo (10–12 h activas)"
Cohesion: 0.50
Nodes (4): Calibración (2026-11-30, `python balance/sim_capa3.py`), Con las recompensas de los logros (2026-12-23), Pulido · Ritmo nuevo (10–12 h activas), Reglas del simulador

### Community 110 - "capa4_criticalidad.test.ts"
Cohesion: 0.04
Nodes (44): avanzarGigantes(), cambiarPapel(), hayCriticalidad(), MEJORAS_CRITICALIDAD, papelLleno(), papelTope(), alto, c (+36 more)

### Community 111 - "Progreso"
Cohesion: 0.14
Nodes (12): Antes, Capa 4 (Vacío, detrás de la beta; numeración 1/2/3/4), Falta, Fase 10: test de balance de punta a punta (tabla final), Fase 2 del pulido: simulador (2026-11-29, calibrado; cerrado 2026-11-30), Fase 2: tabla calibrada (`python balance/sim_capa3.py`, revisando cada 15 s; ~30 s con la columna de 60 s, `--rapido` ~15 s), Hecho, Problemas conocidos (+4 more)

### Community 112 - "ComoFunciona.svelte"
Cohesion: 0.06
Nodes (86): Las liberaciones (se abren en momentos distintos), umbralLog10(), anillos(), cascadaC(), caudal(), densidad(), energiaPorGrano(), multAnillos() (+78 more)

### Community 113 - "capturas-pulido.mjs"
Cohesion: 0.06
Nodes (28): enIgnicion(), fallas, MITAD, REAL, [url = 'http://localhost:5173', out = 'capturas/capa4_colapso', solo], abrir(), cola, [donde = 'local', out = 'capturas/pulido/despues', solo = 'pc,celu,chico', filtro = '', locale = 'es-AR'] (+20 more)

### Community 114 - "capturas-celular.mjs"
Cohesion: 0.20
Nodes (9): cdp(), edge, errores, ev(), foto(), pend, TAMANOS, [url, out, lista = '390x844'] (+1 more)

### Community 115 - "ayuda"
Cohesion: 0.22
Nodes (6): ayuda(), down(), focus(), leave(), mostrar(), ocultar()

### Community 117 - "elegir"
Cohesion: 0.31
Nodes (9): ambar(), elegirSola(), inventarioLleno(), reliquiasDelInfinito(), reliquiasPorInfinito(), tipoAutomatico(), tiposReliquia(), unaDeCada() (+1 more)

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

### Community 122 - "Capa 2 · Escarcha"
Cohesion: 0.67
Nodes (3): Balance (2026-11-25), Capa 2 · Escarcha, Pantalla

### Community 123 - "deserializar"
Cohesion: 0.05
Nodes (37): abierto(), cargas1(), logrosConPremio(), contadores(), COPIA_CAPA4, deserializar(), leerMarca(), mismaForma() (+29 more)

### Community 124 - "constelacion.ts"
Cohesion: 0.29
Nodes (5): Astro, CLASES, CONSTELACION, ESTRELLA, [RA0, D0]

### Community 125 - "relicario.ts"
Cohesion: 0.21
Nodes (17): disolverSel(), engarzarSel(), acomodar(), conFoto(), conRel(), desequipar(), disolver(), equipadas() (+9 more)

### Community 126 - "Endgame: cuatro mecánicas nuevas"
Cohesion: 0.18
Nodes (9): Antiarena (Escandio), Criticalidad (Potasio), Endgame: cuatro mecánicas nuevas, Expansión del universo (Manganeso), Materia oscura (Vanadio), Constelación (antes, la Red), Cómo está hecho (prompt 6, beta), Los otros 18 (2026-12-25, beta; efectos aprobados por Feli) (+1 more)

### Community 127 - "botones_capa.test.ts"
Cohesion: 0.32
Nodes (7): ARCHIVOS_BASE, ARCHIVOS_CAPA3, botones(), clases(), CSS, FUENTES, gemas

### Community 128 - "Sí"
Cohesion: 0.18
Nodes (11): Constelación, Elementos, La estrella (`render/estrella.ts`, WebGL2), La luz, Las Capas 1–3 con esta piel (prompt 6), Líneas, escalas y retículas, Material (`render/vacio.css`), Paleta (`render/tokens.ts`) (+3 more)

### Community 129 - "Capa 2 · Relicario de Cristal"
Cohesion: 0.25
Nodes (8): Capa 2 · Relicario de Cristal, Cómo se ve, Elección, Inventario, Pulido (con la Escarcha), Tipos (efecto por nivel n = 0, 1, 2…), costoPulidoLog10(), esquirlasDisolver()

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
Cohesion: 0.08
Nodes (21): distancia(), Geometria, nuevaPila(), PilaGeo, cargar(), entra(), crecer(), libres (+13 more)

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
Nodes (63): svelte, HITOS_HECHOS, desde, f, ganados, lista, p, prox (+55 more)

### Community 139 - "partida50.mjs"
Cohesion: 0.22
Nodes (8): cdp(), errores, ev(), foto(), pend, t0, [url, out, W = '1280', H = '720'], ws

### Community 140 - "medir-rendimiento.mjs"
Cohesion: 0.08
Nodes (16): TIPOS, [dir, dev = 'http://localhost:5173'], srv, TIPOS, cdp(), edge, errores, espera() (+8 more)

### Community 141 - "Ritmo, balance e implementación"
Cohesion: 0.10
Nodes (18): Guías y ayuda, Logros que son progresión (todas las capas), Los 18 logros de la Capa 4 (2026-12-24, beta), Reglas, Tipos de recompensa, Antes: con 7 niveles estelares (2026-12-24), Cómo se recalibró (2026-12-25), Lo que dan el simulador y el juego (2026-12-25) (+10 more)

### Community 143 - "color.ts"
Cohesion: 0.26
Nodes (12): aRgb(), campana(), cie(), colorDeOnda(), cromaticidad(), DRAPER, xyzCuerpoNegro(), crearRestos() (+4 more)

### Community 144 - "PopComunidad.svelte"
Cohesion: 0.28
Nodes (13): AvisoComunidad, avisoVacio(), CADA_S, contar(), esApoyo(), leerAviso(), mostrado(), seg() (+5 more)

### Community 145 - "comprobar.sh"
Cohesion: 0.83
Nodes (3): dif(), paso(), comprobar.sh script

### Community 146 - "relicarioFuego"
Cohesion: 0.62
Nodes (7): Cómo quedó (fase 7, beta), casilleros(), encenderFuego(), ordenarDeFuego(), relicarioFuego(), reliquiasDeFuego(), reliquiasPorTiempo()

### Community 149 - "formato"
Cohesion: 0.06
Nodes (44): Moneda, Via, corre(), cuanto(), monedas, mueve, ritmo(), s (+36 more)

### Community 150 - "Temperatura, Motor de Brasas y reparto del calor"
Cohesion: 0.29
Nodes (7): Cómo quedó la Temperatura (fase 3, beta), El Motor de Brasas, El reparto del calor, Etapas 3 y 4 (fase 7, beta), Fase 11 (auditoría), La Temperatura, Temperatura, Motor de Brasas y reparto del calor

### Community 152 - "escarcha_reliquias.test.ts"
Cohesion: 0.06
Nodes (26): Cuándo y cómo, Guardado, Pase de partida (itch.io → GitHub Pages, Safari → app instalada), Qué guarda la Capa 2, Versiones y migraciones (refactor-escalable), migrarRelicario(), TIPOS, Pieza (+18 more)

### Community 153 - "estratos.worker.ts"
Cohesion: 0.29
Nodes (5): e, Entrada, PESOS, Salida, Datos

### Community 157 - "recompensas.test.ts"
Cohesion: 0.06
Nodes (74): Cómo quedó la Ignición (fase 10, solo en la beta), Antes de empezar: migración de partidas, Cómo quedó (fase 1A, para todos, sin la marca de beta), comprimir(), puedeComprimir(), MUTACIONES, precioLog10(), congelada() (+66 more)

### Community 161 - "formulas.ts"
Cohesion: 0.11
Nodes (49): Cómo quedó (fase 6, beta), Capa 2 (Fuego, en beta), cascadaEf(), costoCascada(), costoCaudal(), costoColor(), costoMutacion(), curva() (+41 more)

### Community 162 - "Capa 2 · Bucle, producción y balance"
Cohesion: 0.22
Nodes (9): Bucle, Capa 2 · Bucle, producción y balance, Duración (desde el primer Infinito; `python balance/sim_capa2.py --robustez`), Ganchos para la Capa 3, Problemas a evitar, Producción completa, Qué es, Qué es aproximado (+1 more)

### Community 163 - "pulido/mapa.md"
Cohesion: 0.11
Nodes (13): Escarcha eterna (Frío con fuego), Fase 11 (auditoría), La Fundición, El Horno y el Vidrio, Mejoras del Horno (con Vidrio; el nivel L cuesta 10^(c0 + paso·L + cub·L³/6), redondeado al exponente entero), Pulido · Defectos con giro, Pulido · Limpieza, Cada recurso: de dónde sale y a dónde va (+5 more)

### Community 164 - "capturas-capa2.mjs"
Cohesion: 0.09
Nodes (20): cdp(), edge, errores, ev(), foto(), pend, [url, out], ws (+12 more)

### Community 165 - "Criticalidad.svelte"
Cohesion: 0.12
Nodes (27): sector(), dibujar(), css(), cuerpoNegro(), RGB, aClaridad(), arenaDeLuz(), deLinea() (+19 more)

### Community 166 - "Pulido · Calor de la pila, dos temperaturas y Temple"
Cohesion: 0.50
Nodes (4): 1. El calor de la pila, 2. Dos temperaturas, 3. El Temple (fuego contra hielo), Pulido · Calor de la pila, dos temperaturas y Temple

### Community 168 - "Pulido · Hitos de Fundición y autocompradores de la Capa 2"
Cohesion: 0.50
Nodes (4): Deshielo, nodo de fuego nuevo, Dónde se ven, La escalera, Pulido · Hitos de Fundición y autocompradores de la Capa 2

### Community 170 - "sectores.ts"
Cohesion: 0.53
Nodes (4): COLOR_SECTOR, COLOR_SECTOR_CIELO, COLOR_SECTOR_PUBLICO, coloresSector()

### Community 172 - "Capa 1 · La pila (física y pila visual)"
Cohesion: 0.67
Nodes (3): Capa 1 · La pila (física y pila visual), Física real que sostiene la economía, Pila visual

### Community 173 - "La Red de fuego"
Cohesion: 0.50
Nodes (4): Cómo quedó el aspecto (fase 4, beta), Fase 6 (beta), Fase 7 (beta), La Red de fuego

### Community 174 - "Nucleosíntesis: la tabla periódica"
Cohesion: 0.50
Nodes (4): Cómo está hecho (prompt 5, beta), Cómo se consigue un elemento, Las familias tienen una regla (y enseñan química real), Nucleosíntesis: la tabla periódica

### Community 175 - "Pulido · Bifurcaciones fuego o hielo"
Cohesion: 0.67
Nodes (3): Cómo se abren, Nodos que se fusionan o cambian, Pulido · Bifurcaciones fuego o hielo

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
Cohesion: 0.07
Nodes (34): Capa 1 · Interfaz de la Arena, Debug (solo `import.meta.env.DEV`), Distribución, Iconos y paneles, Inicio, Revelado progresivo (`revelado` en config), Tienda, Capa 2 · Interfaz de Cristalización (+26 more)

### Community 190 - "crearEstrella"
Cohesion: 0.10
Nodes (19): pintar, nucleo, bien, foto, GEOMETRIAS, H, pintar, R (+11 more)

### Community 193 - "Capa 4 · Dirección de arte"
Cohesion: 0.18
Nodes (8): Capa 4 · Dirección de arte, Prohibido, Qué hay hecho, Cómo quedó (2026-12-24, beta), Estética del vacío, La Supernova (fin de la capa), Puente a la Capa 5, Supernova, estética y puente a la Capa 5

### Community 196 - "capturas-2.0.mjs"
Cohesion: 0.18
Nodes (10): abrir(), CEL, cristal(), errores, espera(), grabar(), IR, PC (+2 more)

### Community 207 - "bifurcaciones.ts"
Cohesion: 0.11
Nodes (29): En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`), Fase 9 (beta), lado(), ecoLog10(), abismoHeladoLog10(), BIFURCACIONES, cambiarLado(), costoCambio() (+21 more)

## Knowledge Gaps
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `core/index.ts` to `pantallas/Vacio.svelte`, `Espacio.svelte`, `capa2/defectos.ts`, `ParedEstrella.svelte`, `CFG4`, `autoDisponible`, `clips.ts`, `Automatizacion.svelte`, `estratosLienzo.ts`, `Debug.svelte`, `historial.ts`, `Planetas.svelte`, `linea_base.test.ts`, `Pila.svelte`, `sonido.ts`, `grillas.ts`, `Opciones.svelte`, `capa3/fuego.ts`, `canal`, `bot3.ts`, `guardado.ts`, `pilaVisual.ts`, `snapshots.mjs`, `motorFuego.ts`, `package.json`, `fotos.ts`, `reinicios.ts`, `ref_node_child_process`, `hitos_fundicion.test.ts`, `mantener`, `capa4_criticalidad.test.ts`, `ComoFunciona.svelte`, `deserializar`, `botones_capa.test.ts`, `rafaga.test.ts`, `seleccion.test.ts`, `PilaGeo`, `Capas.svelte`, `color.ts`, `PopComunidad.svelte`, `escarcha_reliquias.test.ts`, `recompensas.test.ts`, `sectores.ts`, `bifurcaciones.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `estadoInicial()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`estadoInicial()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `sim_capa4.py` be split into smaller, more focused modules?**
  _Cohesion score 0.039738195418419824 - nodes in this community are weakly interconnected._
- **Why does `Cómo quedó el Escalado (fase 9, solo en la beta)` connect `capa3/fuego.ts` to `sim_capa3.py`, `Escarcha.svelte`, `infinito.ts`, `Escalado e Ignición`, `formato`, `recompensas.test.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `deserializar()` (e.g. with `2. Deuda conocida (por gravedad)` and `Versiones y migraciones (refactor-escalable)`) actually correct?**
  _`deserializar()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `pantallas/Vacio.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.03697478991596639 - nodes in this community are weakly interconnected._
- **Why does `soft_cristales()` connect `sim_capa3.py` to `capa3/fuego.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._