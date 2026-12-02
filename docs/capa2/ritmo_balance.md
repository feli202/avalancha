> Reemplazado en parte por docs/capa2/pulido/ritmo.md.

## Resumen

La Capa 2 dura 10–12 h, tiene su propio reinicio (la Fundición) y no agrega sistemas sueltos: el fuego transforma lo que ya existe. Cada nodo de la Red tiene un nivel de fuego que lo cambia; la Escarcha se vuelve eterna; el Relicario, la Cascada, las Mutaciones y las compresiones se liberan; los Defectos ganan 5 cargas. Encima de todo hay tres cosas nuevas: la Temperatura (que sube el exponente de la producción), el Horno (el estrato 9, que funde arena en Vidrio) y el Motor de Brasas (la pantalla central, donde se reparte el calor).

- Monedas nuevas: Brasas (al fundir) y Vidrio (del Horno, todo el tiempo).

- Ritmo: la primera Fundición es apenas empieza la capa (la partida ya está en 1e308); la vuelta que sigue tarda alrededor de 1 h y después cada vuelta se acelera mucho con cada mejora de fuego.

- Final: la Ignición. La Temperatura llega tan alto que la arena se vuelve plasma, el cuarto estado de la materia. Es el puente a la Capa 3, que cambia las físicas de la pila (derrumbes en diagonal), toca el espacio y el tiempo y tiene a π como símbolo y mecánica.

- Sin velocidad del juego ni Fuelle por ahora: quedan guardados para más adelante.

Los números de `docs/capa2/` están calibrados con `balance/sim_capa2.py` (fase 2, 2026-11-26); las constantes viven solo en `balance/config_capa2.json`. Si un número de la doc y el simulador no coinciden, manda el simulador.

## Ritmo, balance e implementación

### Ritmo objetivo (10–12 h activas)

| Hora | Hito |
|---|---|
| 0:00 | Migración; empieza la primera vuelta hacia 1e308 Cristales |
| ~1:00 | Primera Fundición (cinemática de derretido, Motor etapa 1) |
| 1:00–2:00 | Memoria eterna, El Horno, Lecho infinito; primeras vueltas de 20–30 min |
| ~1:30 | DESBORDE (Cascada sin máximo) |
| ~2:30 | METAMORFOSIS; Motor etapa 2 (Horno) |
| ~3:30 | Fallas: cargas 2–5 de los Defectos 1–4 |
| ~4:00 | Escarcha eterna; INERCIA ETERNA; Motor etapa 3 |
| ~5:00 | Fusión del Infinito (Cristales > 1e308; las Brasas empiezan a escalar) |
| ~6:30 | Relicario de fuego completo; Motor etapa 4 |
| ~8:00 | Fallas profundas; ~3.000 K |
| 9:00–11:00 | Vueltas de 3–5 min, cargas 5 de los Defectos, Abismo ardiente y Fusión |
| 10–12 h | Ignición a 5.778 K |

### Calibración (`python balance/sim_capa2.py`, jugador que revisa cada 15 s)

Arranca en la partida real de fin de Capa 1 migrada a 1e308 y funde a las 0:00 (la partida ya está en el tope: la primera Fundición es inmediata y da 1 Brasa para Memoria eterna; la vuelta larga y despareja es la que sigue). Hito "en rango" = ±30 min de la ventana.

| Hito | Objetivo | Sim |
|---|---|---|
| Primera Fundición | 0:00 | 0:00 |
| Memoria eterna (primera vuelta) | 0:00–1:00 | 0:13 |
| Fin de la primera vuelta (2.ª Fundición) | ~1:00 | 1:10 |
| Lecho infinito (LECHO) | 1:00–2:00 | 1:11 |
| DESBORDE | ~1:30 | 1:45 |
| El Horno (Motor etapa 2) | 1:00–2:00 y ~2:30 | 2:14 |
| METAMORFOSIS | ~2:30 | 2:39 |
| Fallas | ~3:30 | 3:22 |
| Escarcha eterna (Motor etapa 3) | ~4:00 | 3:52 |
| INERCIA ETERNA | ~4:00 | 4:11 |
| Fusión del Infinito | ~5:00 | 5:26 |
| Relicario de fuego (Motor etapa 4) | ~6:30 | 6:30 |
| Fallas profundas | ~8:00 | 8:05 |
| 3.000 K | ~8:00 | 8:28 |
| Vueltas de 3–5 min (desde ahí, todas ≤ 5 min) | 9:00–11:00 | 9:33 |
| Abismo ardiente | 9:00–11:00 | 9:43 |
| Fusión (Ruptura II) | 9:00–11:00 | 9:48 |
| Cargas 5 de los 8 Defectos | 9:00–11:00 | 9:56 |
| **Ignición (5.778 K)** | 10–12 h | **9:56** |

20/20 en rango. 106 vueltas; las vueltas 2.ª a 4.ª duran 33, 29 y 25 min; ninguna pasa de 20 min después de la 5.ª.

- **Fuentes** (log10 V al fundir, desde la 2.ª vuelta): la más pesada llega a **40,3 %** (Presión, vuelta 14, ~3:58); el resto del tiempo todas quedan ≤ 40 %. Al empezar, la partida real (fin de Capa 1) tiene la Escarcha en 89 %: es el estado de la Capa 1 y no cuenta.
- **Huecos**: el más largo es de **34,8 min**, en la primera vuelta (Esquirla de fuego/Geoda nv1 a las 0:20 y nv2 a las 0:55). Con eso, estas dos reglas quedan apenas fuera.
- **Robustez**: revisando cada 60 s entran 13/20 (casi todo llega entre 10 y 50 min más tarde y las cargas 5 no terminan antes de la Ignición), parecido a la columna de 60 s de la Capa 1.
- **Sensible**: cambios chicos (redondear un parámetro) corren eventos discretos (cargas, compras) y mueven hitos de a decenas de minutos. Recalibrar con el simulador, nunca a mano.
- **Antes de la Fusión** (4:00–5:26) las vueltas duran 1,5–2 min: sin Fusión cada Fundición da M_B Brasas, así que conviene fundir lo más seguido posible. Después de la Fusión vuelven a 6–8 min y bajan a 2–5 min al final.
- **Cristales**: e450 a las 6:40, e520 a las 8:00, e700 a las 9:30 y ~e1.000 en la Ignición (no llegan a e1e6).

**Recalibración 2026-11-27** (Esquirla de fuego y Geoda con Brasas, hito de Cristales/s a 3.000 K): `escarcha_eterna.M` 1 → 8; Esquirla de fuego ×1,02 y costo 2^L Brasas; Geoda costo 5^L Brasas; precios Inercia eterna 15 → 10, Relicario de fuego 63 → 52, Fallas profundas 123 → 100, Fusión del Infinito 43 → 32. Simulador (`--rapido`): 19/20, Ignición 9:45, Fusión del Infinito 5:01, 3.000 K 8:19; falla "Cargas 5" (el bot no termina 1–2 cargas antes de la Ignición). Núcleo real (`npm run test:capa2`): 18/20, Ignición 9:47; fuera por poco Inercia eterna 4:30 y 3.000 K 8:31. Siguen fuera, como antes, el hueco (55,7 / 53,4 min desde ~0:12: ya no hay Esquirla/Geoda en la primera hora) y la Presión (45,3 % sim, 42,2 % núcleo; antes 40,3 / 39,5 %).

**Recalibración 2026-11-29** (nodos con fuego en nv4 permanente: cada vuelta arranca con ellos en nv4, `redConFuego`): el simulador ahora hace lo mismo (`Jugador`) y se le arreglaron dos cosas del bot que el cambio destapó: llena los estratos antes de la tienda (como el juego, que tras fundir no los abre de a uno; con Romper el Infinito desde el arranque el primer Infinito ya pagaba las 8 aperturas vacías y la vuelta se trababa) y reintenta los Defectos a más tardar en el tope 1e308 (también el bot del núcleo). Números: Temperatura `por_brasa` 795 → 815, Relicario de fuego 52 → 74, Fallas profundas 100 → 170 Brasas. Simulador (`--rapido`): 19/20, Ignición 9:58, Presión 37,9 %, hueco 51,2 min; falla solo "Cargas 5", como antes. Núcleo (`npm run test:capa2`): 19/20, Ignición 10:38; fuera 3.000 K 8:50, la Presión (48,1 %) y el hueco (55,6 min). Revisando cada 60 s, 16/20.

**Recalibración 2026-11-29 (contra el núcleo):** el núcleo y el simulador dan la misma economía en cada Fundición (Temperatura y peso de cada fuente con 1–3 puntos de diferencia), pero el bot del núcleo tarda más por vuelta desde la 6.ª (~3 min) y llega ~75 min más tarde hacia la F84; no es un error de fórmula. Como el núcleo es el juego, se calibra contra él: Calor latente `K` 50 → 90 K por nivel. Núcleo (`npm run test:capa2`): **20/20**, 3.000 K 8:18, Ignición 10:08, Presión 45,2 % (vuelta 79, pico de una vuelta larga; el resto ≤ 37 %), hueco 55,6 min. Simulador: 15/20 (adelantado ~35 min: Fusión del Infinito 4:22, Relicario de fuego 5:54, Fallas profundas 7:29, Ignición 9:27; sigue sin terminar las cargas 5), Presión 39,2 %, hueco 51,2 min. Probado sin efecto en el pico de Presión: Magma 0,2 → 0,1 y el sector Estratos del Motor 0,5 → 0,2 (en esas vueltas el bot ya no le da calor a Estratos). El hueco de la 1.ª vuelta (nada que comprar entre Memoria eterna y la 2.ª Fundición) queda aceptado: `it.fails` en el test.

**Recalibración 2026-11-29 (Defectos sin comprimir pasada la meta):** dentro de un Defecto ya no se comprime con la meta alcanzada (`puedeComprimir`; los simuladores miran la meta antes que la compresión, ver `docs/capa1/defectos.md`). Los bots ganaban tarde las cargas por ese bug; con el arreglo la capa se adelantaba ~40 min desde las ~3 h (núcleo: Escarcha eterna 3:30, Fusión del Infinito 4:12, Relicario de fuego 5:55, Ignición 9:27; 16/20). Números: precios de Frío 9 → 12, Ruptura (Fusión del Infinito) 32 → 45, Engarces (Relicario de fuego) 74 → 100 y Defectos II (Fallas profundas) 170 → 220 Brasas; Calor latente `K` 90 → 50. Núcleo (`npm run test:capa2`): **20/20**, Escarcha eterna 3:54, Fusión del Infinito 4:56, Relicario de fuego 6:46, Fallas profundas 7:51, 3.000 K 8:08, Ignición 9:44; Presión 48,7 % (vuelta 101; antes 45,2 %) y hueco 56,4 min siguen fuera. Simulador: 19/20 (no llega a "Vueltas de 3–5 min"), Ignición 9:46, Presión 39,8 %, hueco 61,5 min; revisando cada 60 s, 18/20. Con la Fusión más tarde hay más vueltas cortas antes de ella (113 Fundiciones en el simulador, 109 en el núcleo; antes 91 y 87). `sim_capa1.py` da la misma tabla. Sensible: Calor latente 60 dejaba la Presión en 44 % en el simulador y Fallas profundas 230, la Ignición en 9:28.

### Reglas de balance

- Simulador primero. Nada de esto se implementa sin que el simulador de la Capa 2 dé la tabla de arriba (±30 min por hito). Ajustar con `python balance/tune_capa2.py '{...}'` (cambia el config en memoria).

- Ninguna fuente pesa más del 40 % de la producción total en ningún momento (desglose por fuente en el simulador y en Estadísticas). El simulador lo mide al fundir, desde la 2.ª vuelta, con log10 V (la Densidad y la Temperatura multiplican todo y no son fuente).

- Huecos: nunca más de 30 min activos sin una compra nueva que se sienta. Cuentan: nodos de fuego, mejoras del Horno, Esquirla de fuego y Geoda, mejoras de la Escarcha eterna, cargas y cada Fundición.

- Offline: sigue nerfeado como en la Capa 1 (2 h, 10 %, sin Infinitos ni Fundiciones). La Escarcha eterna crece offline al mismo 10 %.

- No hacer análisis largos de balance si no hacen falta: calibrar con el simulador y una tabla, y listo.

- Todo número de la Capa 2 en log10 o break_infinity, y todas las constantes en un solo archivo de configuración.

### Plan de implementación (orden)

- Migración de partidas terminadas a 1e308 Cristales, con reversión de compras (sección Migración). Tests con partidas reales. Se publica sola, antes que todo lo demás.

- Simulador de la Capa 2 sobre el simulador actual del repo (no sobre el viejo): Fundición, Temperatura, Motor, Horno, nodos de fuego, liberaciones, Defectos con cargas. Calibrar la tabla de ritmo.

- Spec corta en docs/ partida por sistema (fundicion.md, horno.md, red_fuego.md, escarcha_eterna.md, defectos_cargas.md) y una línea en docs/INDICE.md por cada uno.

- Núcleo: Fundición + Brasas + Temperatura + guardado v3 con migración.

- Motor de Brasas y reparto del calor (pantalla del iris, 3 repartos guardados).

- Red de fuego: quinto nivel en los 25 nodos, visual de lava y el quinto cuadradito con forma de llama en el panel.

- El Horno y el Vidrio (estrato 9 encendido, mejoras, visual).

- Escarcha eterna, Relicario de fuego y liberaciones.

- Defectos con 5 cargas.

- Escalado, Ignición, resumen final y test de balance completo de la Capa 2.

- Auditoría, pulido en celular, capturas y publicación.

La guía paso a paso con un prompt por sesión (y qué modelo usar en cada una) va aparte, apuntando a los archivos de docs/ para no gastar créditos leyendo todo.
