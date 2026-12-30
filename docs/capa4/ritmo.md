## Ritmo, balance e implementación

### Ritmo objetivo (15–20 h activas)

| Hora | Qué pasa |
| --- | --- |
| 0:00 | Ignición → entrada a la Capa 4, reinicio grande, Gravedad |
| \~0:20 | Hidrógeno (gratis): se enciende el Núcleo |
| \~1:00 | Helio (gratis): la Capa 1 se automatiza y la primera vuelta acelera |
| \~3:00 | **Primer Colapso** (5.778 K) |
| 3:00–6:00 | Vueltas 2–4, de 1,5 h a 45 min: Litio (Planetas), Berilio, Boro (Nebulosa), Carbono (nivel estelar), Nitrógeno, Oxígeno, Flúor (Pozo), Neón |
| \~6:30 | Vuelta 5: **Sodio, se abre el Vacío (π)**. Vueltas de 20–30 min |
| \~7:00 | 3,1 → Espiral |
| 7:00–10:00 | Magnesio (resonancias), Aluminio, Silicio (Telescopio), Fósforo (luz), Azufre, Cloro (tiempo guardado); 3,14 → Hexagonal |
| 10:00–12:00 | Argón, Potasio (**Criticalidad**), Calcio (Cometa); 3,141 → Diagonal |
| 12:00–15:00 | Escandio (**Antiarena**), Titanio, Vanadio (**Materia oscura**); 3,1415 → Radial |
| 15:00–18:00 | Cromo (Colapso automático), Manganeso (**Expansión**); vueltas de 5–10 min |
| 18–20 h | **Hierro: Supernova** |

### Reglas de balance

- **Simulador primero:** nada se programa sin que el simulador dé esta tabla (±30 min por hito).
- **Nunca más de 40 min activos sin algo nuevo** (un elemento, un dígito, una mecánica); un elemento cada 30–45 min de media.
- **Ninguna fuente pesa más del 40 %**, medido en órdenes de magnitud sobre la Temperatura del Núcleo, la fusión y la producción de la Arena, desde que se abre el Vacío. Antes casi no hay otra fuente que la Gravedad.
- **Bots de control:** uno que nunca entra al Vacío y otro que nunca acomoda órbitas tienen que llegar a la Supernova al menos un 40 % más tarde. Si no, esas mecánicas no son decisiones reales.
- **Las geometrías se miden en la simulación real de la pila, pero su multiplicador es de diseño y creciente** (Feli, 2026-12-23; por qué, en [vacio_pi.md](vacio_pi.md)).
- **Offline** como en las otras capas: 2 h al 10 %, sin Colapsos.
- Números en log10 o con números grandes; constantes en un solo config de la capa.

### Lo que dan el simulador y el juego (2026-12-25)

`python balance/sim_capa4.py` (unos 5 min; `--rapido`: solo el bot normal, 2 min) rehace de verdad las Capas 1–3 en cada vuelta, con `sim_capa3.py`. Sale con error si algo queda fuera de rango.

| Hito | Objetivo (±30 min) | Simulador | Juego |
| --- | --- | --- | --- |
| Hidrógeno / Helio | 0:20 / 1:00 | 0:04 / 0:42 | 0:03 / 0:47 |
| Primer Colapso y Litio | 3:00 | 2:43 | 2:52 |
| Neón | 5:30–6:00 | 5:42 | 5:49 |
| Termina la vuelta 5 | 6:30 | 6:00 | 6:06 |
| Sodio | 6:30 | 6:30 | 6:34 |
| 3,1: Espiral | 7:00 | 6:40 | 6:44 |
| Magnesio | 7:00–8:00 | 6:56 | 7:03 |
| 3,14: Hexagonal | 7:00–10:00 | 7:10 | 7:15 |
| Cloro | 9:00–10:00 | 9:37 | 9:37 |
| 3,141: Diagonal | 10:00–12:00 | 11:06 | 11:10 |
| Potasio | 10:00–12:00 | 11:12 | 11:23 |
| 3,1415: Radial | 12:00–15:00 | 11:56 | 11:58 |
| Calcio | 11:00–12:00 | 12:04 | 11:59 |
| Escandio | 12:00–13:00 | 12:53 | 12:23 |
| Vanadio | 13:00–15:00 | 14:01 | 14:03 |
| Cromo | 15:00–16:30 | 15:29 | 15:18 |
| Manganeso | 16:00–18:00 | 16:42 | 16:26 |
| **Hierro: Supernova** | 18:00–20:00 | 18:29 | 18:09 |
| Hueco más largo | hasta 40 min | 38 min | **44 min** |

En negrita, lo que queda fuera o al límite. **Los 20 hitos entran en los dos** (`npm run test:capa4`: 28 de 29).

- **Lo que falla en el juego:** dos huecos de 44 min en la primera hora y media (0:03 a 0:47 y 0:47 a 1:31), antes de cualquier cosa de esta recalibración; ya estaban. De ahí en adelante, 38 min como mucho.
- **El simulador y el juego difieren hasta 30 min al final** (Escandio y Supernova): un cambio chico en el orden de las compras los mueve eso o más.
- **2026-12-30, con la Cascada de la Capa 1 más barata al principio** (solo simulador, falta `npm run test:capa4`): Supernova 18:31, 19/20 (la vuelta 5 cae a las 5:55, 5 min antes del margen) y un hueco de 45 min desde las 13:39. El control está al filo: sobre los números viejos, subir el costo de la Cascada un orden da 43 min y pasar su `g` de 6 a 6,1 da 47. Sin recalibrar.
- **Bots en el juego:** sin Vacío ×1,42 y sin acomodar órbitas ×1,53 (mínimo ×1,4); bucle, acumular e implosionar más de ×1,05 (cortan a las 19 h sin llegar).
- **La partida:** 61 Colapsos y 6 cifras de π en el simulador; 57 y 7 en el juego.

### Cómo se recalibró (2026-12-25)

Los 11 números que cambian, además de los 18 efectos:

| Qué | Antes | Ahora | Para qué |
| --- | --- | --- | --- |
| Temperatura que pide cada Colapso | ×1,4 | ×1,46 | Vueltas más largas: la 5 terminaba temprano |
| Masa solar base | 30 | 28 | Lo mismo |
| Masa solar según la vuelta (exponente) | 1,2 | 1,1 | Frena de las 9 h en adelante |
| Costo del Boro | 12 | 10 | Que alcance en medio de la vuelta 2 (hueco) |
| Estelar de Sedimentación | 50 | 90 | No se lleva la Masa solar del Flúor (hueco) |
| Estelar de Cascada+ | 57 | 100 | Sigue en orden de costo |
| Estelar de Ruptura II | 30 millones | 20 millones | Se compraba 2 min antes de la Supernova; ahora, 11 |
| Fusión del Sodio (min) | 110 | 150 | 3,1 después de las 6:30 |
| Fusión del Cromo (min) | 370.000 | 2.000.000 | Frenar el final |
| Fusión del Manganeso (min) | 500.000 | 3.200.000 | Frenar el final |
| Fusión del Hierro (min) | 1.050.000 | 12.000.000 | Frenar el final y dar tiempo al nivel estelar 25 (con 6.000.000, la Supernova del juego entraba por 2 min y con 24) |

- **Cielo completo se consigue antes de la Supernova** en los dos: el último nivel, Ruptura II, a las 17:53 (en el juego también).
- **Control y tramposos:** sin Vacío ×1,51, sin órbitas ×1,63; bucle y acumular más de ×1,19; implosionar siempre ×0,99 (mínimo ×0,91): le gana por 13 min a la forma normal, dentro de lo permitido.
- **Con otro estilo de juego** (medido con Ruptura II a 30 millones y el Hierro a 6.000.000): entrar al Vacío cada 30 min da 18:12 y hueco de 38; gastar más en mejoras antes del próximo elemento, 18:03 y hueco de 42. Los 20 hitos entran en los dos.
- **Sin medir:** un jugador que aproveche a fondo los niveles que se juegan, y el progreso offline.

### Qué tenía mal el simulador (corregido el 2026-12-24)

Hasta ese día el simulador daba 17:43 y el juego 16:56, con el simulador "en rango" por errores que se tapaban entre sí. No se cambió ningún número de balance.

1. **Lecho infinito:** el Neón lo da gratis, pero el simulador solo lo activaba al comprarlo. Desde el Neón se quedaba en 17 Compresiones por Infinito y el juego hace más de 60. Además la lista de umbrales se cortaba en la 64.
2. **Cuándo cobrar el Infinito:** decidía con los Cristales sin el exponente de la Gravedad, que después sí pagaba, y se iba a los 8 s. Antes de la primera Fundición cobra apenas alcanza para fundir, como el bot del juego.
3. **Presión y Temperatura quietas:** los multiplicadores solo se recalculaban al comprimir; el juego lo hace en cada paso.
4. **Paso de 0,5 s:** el primer segundo después de comprimir va de a 0,05 s, como el juego (`bot.paso_s`).
5. **18 de los 25 niveles estelares** todavía no se venden en el juego ("Próximamente") y el simulador los compraba. Ahora vende los mismos que el juego.

**El bot del test también tenía un error** (`tests/bot3.ts`): miraba cuánto pesa cada fuente sin el tope blando de la Capa 4, creía que los Colores pesaban de más y le sacaba el calor a la Pila para dárselo a la Red y a los Estratos. De ahí salía el Vidrio de 10^91 contra 10^70. Ojo: **ese reparto es legal y le gana al bot por 48 min** (Supernova a las 16:56), así que un jugador lo puede encontrar.

### Antes: con 7 niveles estelares (2026-12-24)

| Hito | Objetivo (±30 min) | Simulador | Juego |
| --- | --- | --- | --- |
| Hidrógeno | 0:20 | 0:04 | 0:03 |
| Helio | 1:00 | 0:42 | 0:47 |
| Primer Colapso y Litio | 3:00 | 2:43 | 2:52 |
| Neón | 5:30–6:00 | 5:40 | 5:37 |
| Termina la vuelta 5 | 6:30 | **5:40** | **5:48** |
| Sodio (Vacío) | 6:30 | 6:18 | 6:15 |
| 3,1: Espiral | 7:00 | **6:29** | **6:25** |
| 3,14: Hexagonal | 7:00–10:00 | 6:59 | 6:56 |
| Magnesio | 7:00–8:00 | 6:49 | 6:56 |
| Cloro | 9:00–10:00 | 9:07 | 9:05 |
| 3,141: Diagonal | 10:00–12:00 | 10:36 | 10:28 |
| Potasio | 10:00–12:00 | 10:43 | 10:39 |
| Calcio | 11:00–12:00 | 11:21 | 11:15 |
| 3,1415: Radial | 12:00–15:00 | **11:18** | **11:11** |
| Escandio | 12:00–13:00 | 12:18 | 12:12 |
| Vanadio | 13:00–15:00 | 13:34 | 13:30 |
| Cromo | 15:00–16:30 | 14:41 | 14:37 |
| Manganeso | 16:00–18:00 | 15:54 | 15:48 |
| **Hierro: Supernova** | 18:00–20:00 | 17:44 | 17:44 |
| Hueco más largo sin nada nuevo | hasta 40 min | **72 min** | **88 min** |

En negrita, lo que queda fuera. **Los dos coinciden** (9 min de diferencia como mucho), así que lo que falta es calibrar, no buscar errores.

- **Fuera, en los dos:** la vuelta 5, 3,1 y 3,1415 llegan temprano (entre 1 y 20 min antes del margen) y sobran huecos: en el simulador, 72 min desde las 14:42, 45 desde las 16:31 y 42 desde las 4:58; en el juego, 88 desde las 16:15, 66 desde las 14:42, 49 desde las 13:41 y dos de 44 en la primera hora y media.
- **La partida:** 46 Colapsos y 6 cifras de π en el simulador; 48 y 5 en el juego.
- **Fuente que más pesa desde el Vacío:** Núcleo, geometría 30 %; fusión, planetas 32 %; Arena, Cauce 37 %.
- **Bots en el simulador:** sin Vacío ×1,54 y sin acomodar órbitas ×1,78 (tenían que tardar al menos ×1,4); bucle y acumular más de ×1,24, implosionar ×1,05. En el juego (`npm run test:capa4`, 25 de 29: falla lo que está en negrita): sin Vacío ×1,43, sin órbitas más de ×1,64, bucle y acumular más de ×1,07 (cortan a las 19 h sin llegar), implosionar ×1,02. **El bot sin Vacío es el único que no coincide** (25:16 en el juego, 27:17 en el simulador; sin investigar) y quedó cerca del mínimo.
- **Qué no simula:** el progreso offline. Cómo aguanta otras formas de jugar (mirar cada 60 s, menos Vacío) se midió antes de estas correcciones: hay que repetirlo al recalibrar.

### Plan de implementación

0. **Base:** el refactor escalable y Graphify ya hechos (receta de docs/NUEVA\_CAPA.md). La Capa 4 va detrás del código de beta.
1. **Logros con recompensa en las Capas 1–3**, con sus simuladores recalibrados (va primero porque cambia el ritmo de todo).
2. **Simulador** de la Capa 4 sobre el de las capas anteriores, con la tabla de ritmo, los bots de control y los bots tramposos del Vacío.
3. **Docs cortos** por sistema en la carpeta de la capa, con una línea cada uno en el INDICE.
4. **Entrada, Colapso con requisito creciente, Masa solar y Gravedad** (con su pantalla) y guardado con migración.
5. **Núcleo y tabla periódica** (los 26 elementos, con sus efectos a medida que existan los sistemas).
6. **Reskin de vacío** de las Capas 1–3, Constelación con nivel estelar, Nebulosa con Vidrio y Telescopio.
7. **Planetas, órbitas, Cometa y resonancias.**
8. **El Vacío, π, Radianes y las 5 geometrías** (el worker de la pila con las grillas nuevas), con las reglas anti-trampas.
9. **Espacio-tiempo:** Pozo con pulsos, velocidad de la luz, tiempo guardado.
10. **Criticalidad y Antiarena.**
11. **Materia oscura y Expansión.**
12. **Supernova, resumen, logros y guías de la capa**, y test de balance completo.
13. Auditoría, celular, capturas y publicación.

La guía con un prompt por sesión (modelo y esfuerzo de cada una) va aparte, cuando apruebes este diseño.
