# Índice de la documentación

Leé solo el archivo del sistema que vas a tocar. Lo vigente HOY. Numeración: Capa 1 = Arena, Capa 2 = Cristalización, Capa 3 = Fuego (lo escrito en `PROGRESO.md` antes del 2026-12-21 usa 0/1/2). Para ubicar código, primero el grafo (`graphify query`, ver CLAUDE.md).

## General
- [ARQUITECTURA.md](ARQUITECTURA.md) — mapa del código por capa, problemas conocidos y arquitectura objetivo (el refactor).
- [NUEVA_CAPA.md](NUEVA_CAPA.md) — receta paso a paso para agregar una capa.
- [general/arquitectura.md](general/arquitectura.md) — stack, núcleo puro, configs, bucle, build y carpetas de `src/`.
- [general/estilo.md](general/estilo.md) — reglas fijas (sin scroll, multiplicadores, textos), colores, sonido, accesibilidad.
- [general/guardado.md](general/guardado.md) — cuándo se guarda, validación, respaldos, migraciones, pase de partida.
- [general/rendimiento.md](general/rendimiento.md) — tope de fps, render a demanda, modo ahorro, cómo se mide.
- [general/distribucion.md](general/distribucion.md) — GitHub Pages, itch.io, galaxy, PWA, aviso de versión, comunidad.

## Capa 1 · Arena
- [capa1/pila.md](capa1/pila.md) — física de la pila, pila visual (worker + WebGL), escala, marcos, zoom.
- [capa1/economia.md](capa1/economia.md) — producción, Caudal, colores, anillos, Cascada, Mutaciones, precios, tiempos y test.
- [capa1/compresion.md](capa1/compresion.md) — Compresión (umbrales, Densidad, barra) e Infinito.
- [capa1/interfaz.md](capa1/interfaz.md) — revelado, distribución escritorio/celular, tienda, ajustes, notaciones, logros, debug.

## Capa 2 · Cristalización
- [capa2/bucle_y_balance.md](capa2/bucle_y_balance.md) — bucle, producción completa, tabla de tiempos, test lento, problemas a evitar.
- [capa2/cristales.md](capa2/cristales.md) — fórmula de Cristales, Romper el Infinito, Infinito automático.
- [capa2/red.md](capa2/red.md) — forma, costos y efectos de los 25 nodos, cómo se ve.
- [capa2/relicario.md](capa2/relicario.md) — tipos, inventario, fusión, elección, Pulido.
- [capa2/estratos.md](capa2/estratos.md) — fórmulas de `s_k` y Presión, compras, embudo 2D.
- [capa2/defectos.md](capa2/defectos.md) — los 8 Defectos, metas, abandono, visuales.
- [capa2/escarcha.md](capa2/escarcha.md) — Punto de ruptura, Esquirlas, mejoras.
- [capa2/automatizacion.md](capa2/automatizacion.md) — autocompradores, Memoria, panel de Automatización.
- [capa2/offline.md](capa2/offline.md) — progreso fuera de línea (las dos capas).
- [capa2/interfaz.md](capa2/interfaz.md) — barra de capas, estética helada, carámbano, primer Infinito, fin de capa, guías.

## Capa 3 · Fuego (spec de diseño; leer solo los archivos que nombra cada fase de PROGRESO.md)
- [capa3/migracion.md](capa3/migracion.md) — tope de 1e308 Cristales, devolución de compras, respaldo y aviso.
- [capa3/beta.md](capa3/beta.md) — puerta de la beta: `esBeta`, marca en la partida, tarjeta, códigos sin servidor (`scripts/codigos_beta.py`).
- [capa3/fundicion.md](capa3/fundicion.md) — reinicio de la Capa 3, Brasas, qué se reinicia y qué es permanente.
- [capa3/temperatura_motor.md](capa3/temperatura_motor.md) — Temperatura (K), Motor de Brasas, reparto del calor.
- [capa3/horno.md](capa3/horno.md) — estrato 9, Vidrio y mejoras del Horno.
- [capa3/red_fuego.md](capa3/red_fuego.md) — quinto nivel de los 25 nodos, efectos y precios en Brasas.
- [capa3/escarcha_reliquias.md](capa3/escarcha_reliquias.md) — Escarcha eterna y Relicario de fuego.
- [capa3/liberaciones.md](capa3/liberaciones.md) — Lecho, Desborde, Metamorfosis, Inercia eterna.
- [capa3/defectos_cargas.md](capa3/defectos_cargas.md) — Defectos con 5 cargas.
- [capa3/escalado_ignicion.md](capa3/escalado_ignicion.md) — escalado tras la 1.ª Fundición e Ignición (5.778 K).
- [capa3/ritmo_balance.md](capa3/ritmo_balance.md) — resumen, ritmo objetivo, tabla calibrada con `balance/sim_capa3.py`, reglas de balance, plan de implementación.

## Capa 3 · Pulido (manda sobre los docs de arriba donde choquen; leé siempre `principios.md` primero)
- [capa3/pulido/principios.md](capa3/pulido/principios.md) — los 7 principios, reglas al implementar, nombres (Temple / Recocido / Templanza).
- [capa3/pulido/mapa.md](capa3/pulido/mapa.md) — el ciclo de una vuelta y de dónde sale y a dónde va cada moneda.
- [capa3/pulido/calor_temple.md](capa3/pulido/calor_temple.md) — calor de la pila, Temperatura actual / de equilibrio / máxima, Temple, Refrigerante, Termostato.
- [capa3/pulido/brasas.md](capa3/pulido/brasas.md) — Brasas al fundir con Temple y vuelta rápida, mínimo 3.
- [capa3/pulido/optica.md](capa3/pulido/optica.md) — Lupa, Prisma, Espejo y Lente de hielo (gastos del Vidrio).
- [capa3/pulido/bifurcaciones.md](capa3/pulido/bifurcaciones.md) — 5 nodos con lado fuego o hielo por Temple; Corriente térmica, Colada, Eco del temple.
- [capa3/pulido/defectos_giro.md](capa3/pulido/defectos_giro.md) — carga 4 combinada, carga 5 fundida, recompensas a Óptica y ciclo.
- [capa3/pulido/hitos_autocompradores.md](capa3/pulido/hitos_autocompradores.md) — escalera de hitos de Fundición, autocompradores de la Capa 2, Deshielo nuevo.
- [capa3/pulido/limpieza.md](capa3/pulido/limpieza.md) — sin Pulido de reliquias ni Esquirla de fuego, Relicario resumen, Templado → Recocido.
- [capa3/pulido/motor.md](capa3/pulido/motor.md) — el Motor como página de la capa: secciones en PC y celular.
- [capa3/pulido/ritmo.md](capa3/pulido/ritmo.md) — tabla de ritmo nueva y reglas del simulador (bots de control).

## Capa 4 · Vacío (pública desde la 3.0; los docs que dicen "beta" cuentan cómo se hizo; leer solo el archivo del sistema que tocás)
- [capa4/mapa.md](capa4/mapa.md) — resumen y decisiones, y cómo se entrelazan los recursos (fuentes y gastos).
- [capa4/arte.md](capa4/arte.md) — dirección de arte (leer antes de cualquier pantalla de la capa): reglas, paleta, tipografía, fuentes de datos y lámina de prueba.
- [capa4/colapso.md](capa4/colapso.md) — entrada, Gravedad, Colapso con requisito creciente y Masa solar; cómo quedó en el juego (prompt 4).
- [capa4/tabla_periodica.md](capa4/tabla_periodica.md) — Núcleo, los 26 elementos, familias y qué da cada uno.
- [capa4/vacio_pi.md](capa4/vacio_pi.md) — el Vacío, π, Radianes, las 5 geometrías y las reglas anti-trampas.
- [capa4/espacio_tiempo.md](capa4/espacio_tiempo.md) — Pozo gravitatorio, velocidad de la luz y tiempo guardado.
- [capa4/planetas.md](capa4/planetas.md) — 4 planetas sin inventario, órbitas de Kepler, resonancias y Cometa.
- [capa4/nebulosa_constelacion.md](capa4/nebulosa_constelacion.md) — Nebulosa (Polvo, Vidrio, Telescopio) y Constelación (nivel estelar).
- [capa4/endgame.md](capa4/endgame.md) — Criticalidad, Antiarena, Materia oscura y Expansión.
- [capa4/logros.md](capa4/logros.md) — logros con recompensa en todas las capas: tipos y reglas, los 18 de la Capa 4 y sus guías.
- [capa4/supernova.md](capa4/supernova.md) — Supernova, estética del vacío y puente a la Capa 5.
- [capa4/ritmo.md](capa4/ritmo.md) — ritmo objetivo (15–20 h), reglas de balance, tabla de `balance/sim_capa4.py`, test de punta a punta (`npm run test:capa4`) y plan de implementación.

## No leer salvo pedido
- `historial/` — PROGRESO viejo completo hasta la 1.0.
- `../archivo/` — `DISENO_CAPA3.md` (diseño original entero de la Capa 3), `DISENO_CAPA4.md` (diseño entero de la Capa 4, ya partido en `capa4/`), `PULIDO_CAPA3.md` (pulido original sin adaptar), SPEC originales, guías, correcciones y actualizaciones ya aplicadas.
