# Pulido · Defectos con giro

Reemplaza en parte [../defectos_cargas.md](../defectos_cargas.md). Fallas y Fallas profundas siguen abriendo las cargas 2–5.

- **Cargas 2 y 3:** como hoy: la regla del Defecto con fuerza n (Vacancia n colores, Dislocación ×0,5^n, Macla ×0,85^n, Impureza ×0,5^n, Fatiga n·t/600) y meta + k·(n − 1).
- **Carga 4, combinada:** la regla de fuerza 4 **más la regla de carga 1 de su pareja** (1+5, 2+6, 3+7, 4+8; orden de `DEFECTOS`).
- **Carga 5, fundida:** la regla de fuerza 5 **más una regla de calor**, distinta en cada Defecto: sin Enfriar, siempre frío, sin calor de la pila, Horno apagado, etc. (lista en config).
- Metas de las cargas 4 y 5: meta + k · (n − 1) × k_x, con la k de cada Defecto de hoy y un k_x por Defecto (`config_capa3.json → pulido.defectos.k_x`). Carga 4: × 1 (Dislocación × 0,5: con la regla de la Frontera encima fallaba hasta la Ignición y cada reintento alargaba la vuelta). Carga 5: × 2,18 (Inclusión × 5,46, Fatiga × 3,82, Frontera × 2,73, Impureza y Vidrio × 1,86), para que las 8 caigan juntas entre ~8:30 y ~9:40. Reglas de calor de las cargas 5 y premios (pieza de Óptica de cada carga 4, mejora del ciclo de cada carga 5) en el mismo lugar.
- **Recompensas:** se conservan las de hoy (recompensa elevada a 1 + 0,375·(n−1), Brasas una sola vez 2/3/7/14, M_B ×1,002). Se suman: cada carga 4 mejora una pieza de la Óptica, y cada carga 5 da una mejora única del ciclo térmico (más Temple por salto, equilibrio más alto, Refrigerante gratis…).
- **Partidas beta:** las cargas ya completas quedan hechas aunque la regla cambie (`fuego.cargas` no se toca).
- Visual de las cargas combinadas y fundidas sobre la pila (los 5 rombos de la ficha siguen).

## Implementado (fase 8, 2026-12-01)

- `core/defectos.ts`: `pareja(s)` (carga 4), `reglaCalor(s)` (carga 5), `enfriandoEf(s)` (el modo con la regla de calor), `opticaCargas` y `cicloCargas` (premios leídos de `fuego.cargas`, sin campo nuevo en el guardado). Las reglas de la pareja van con fuerza 1.
- Horno apagado = la Temperatura no multiplica la producción (como `lograte` del simulador); el Vidrio sigue.
- Visual: `u_defecto2` (skin de la pareja encima) y `u_fundida` (vetas de metal fundido y borde al rojo) en `render/lienzo.ts`.
- Corrida corta: Dislocación 4 cae a las 9:52 (abre 3:51). Bajar su `k_x` 4 a 0,05 la trae a 3:56 pero adelanta las metas de ritmo de cargas 4 y 5; se deja así (decidido 2026-12-01).
