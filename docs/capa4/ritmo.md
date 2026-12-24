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

### Lo que da el simulador (2026-12-24)

`python balance/sim_capa4.py` (unos 5 min; `--rapido`: solo el bot normal, 2 min) rehace de verdad las Capas 1–3 en cada vuelta, con `sim_capa3.py`. Sale con error si algo queda fuera de rango.

| Hito | Objetivo | Simulador |
| --- | --- | --- |
| Hidrógeno | 0:20 | 0:04 |
| Helio | 1:00 | 0:42 |
| Primer Colapso y Litio | 3:00 | 2:59 |
| Neón | 5:30–6:00 | 5:47 |
| Termina la vuelta 5 | 6:30 | 6:03 |
| Sodio (Vacío) | 6:30 | 6:27 |
| 3,1: Espiral | 7:00 | 6:39 |
| 3,14: Hexagonal | 7:00–10:00 | 7:09 |
| Magnesio | 7:00–8:00 | 7:20 |
| Cloro | 9:00–10:00 | 9:32 |
| 3,141: Diagonal | 10:00–12:00 | 10:53 |
| Potasio | 10:00–12:00 | 11:09 |
| Calcio | 11:00–12:00 | 11:48 |
| 3,1415: Radial | 12:00–15:00 | 11:46 |
| Escandio | 12:00–13:00 | 12:43 |
| Vanadio | 13:00–15:00 | 14:02 |
| Cromo | 15:00–16:30 | 15:07 |
| Manganeso | 16:00–18:00 | 16:10 |
| **Hierro: Supernova** | 18:00–20:00 | **17:55** (dentro de los ±30 min) |

- **57 Colapsos.** La Supernova cae a las 17:55 con la Criticalidad y la Antiarena jugadas a mano: 150 gigantes (15 adentro del Vacío), 31 implosiones y 35 rebobinadas. Antes de eso caía a las 18:27, con las mejoras del Pozo partidas en Duración y Recarga y la suelta automática comprada (18:17 antes de eso). Vueltas (medidas antes de los planetas, con la Supernova a las 18:47): 3 h, 1:22, 33–38 min hasta la 6, unos 20 min hacia las 8 h y 4–13 min desde las 16 h.
- **Hueco más largo sin nada nuevo:** 40 min, justo en el límite, desde las 9:40. El siguiente, 38 min, de Hidrógeno a Helio. **Se mueve 1 o 2 min con cualquier cambio de precio:** probando la suelta automática a 10.000, 25.000, 50.000 y 250.000 daba 41 o 42; a 100.000 entra. Con las gigantes pasa lo mismo: una cada 840 s entra y una cada 900 s da 41.
- **Fuente que más pesa desde el Vacío:** Núcleo, geometría 33 %; fusión, planetas 32 %; Arena, Cauce 36 %.
- **Bots:** sin Vacío, la Supernova tarda ×1,71; sin acomodar órbitas, ×1,82; tenían que tardar al menos ×1,4. Los tramposos no le ganan al normal: entrar y salir del Vacío en bucle o solo juntar tiempo y soltarlo tardan ×1,23, e implosionar apenas se puede, sin guardar para Rebobinar, ×1,08.
- **Aguanta otras formas de jugar** (medido antes de los planetas, sin repetir): mirando cada 60 s, entrando la mitad de veces al Vacío o comprando mejoras antes que elementos, los 20 hitos siguen en rango y la Supernova cae entre 18:03 y 18:56. Los huecos sí se estiran, hasta 47 min en el peor caso.
- **Qué no simula:** el progreso offline, y la Materia oscura y la Expansión jugadas a mano (entran por su efecto medio). Hay que volver a correrlo cuando se programe cada una.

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
