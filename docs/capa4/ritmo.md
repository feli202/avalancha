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
- **Chequeado (`balance/ritmo_capa4.py`):** después de la primera vuelta no hay hueco mayor a 40 min. Entre las 10 y las 19 h entran mecánicas (Pozo, luz, planetas, Cometa, Criticalidad, Antiarena, Materia oscura, Expansión, Hubble), cada una con su costo de Masa (400).
- **Ninguna fuente pesa más del 40 %** de la producción.
- **Bots de control:** uno que nunca entra al Vacío y otro que nunca acomoda órbitas tienen que llegar a la Supernova al menos un 40 % más tarde. Si no, esas mecánicas no son decisiones reales.
- **Las geometrías se miden en la simulación real de la pila** (derrumbes por grano en cada grilla) y ese número es el multiplicador.
- **Offline** como en las otras capas: 2 h al 10 %, sin Colapsos.
- Números en log10 o con números grandes; constantes en un solo config de la capa.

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
