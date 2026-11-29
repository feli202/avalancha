# Pulido · Defectos con giro

Reemplaza en parte [../defectos_cargas.md](../defectos_cargas.md). Fallas y Fallas profundas siguen abriendo las cargas 2–5.

- **Cargas 2 y 3:** como hoy: la regla del Defecto con fuerza n (Vacancia n colores, Dislocación ×0,5^n, Macla ×0,85^n, Impureza ×0,5^n, Fatiga n·t/600) y meta + k·(n − 1).
- **Carga 4, combinada:** la regla de fuerza 4 **más la regla de carga 1 de su pareja** (1+5, 2+6, 3+7, 4+8; orden de `DEFECTOS`).
- **Carga 5, fundida:** la regla de fuerza 5 **más una regla de calor**, distinta en cada Defecto: sin Enfriar, siempre frío, sin calor de la pila, Horno apagado, etc. (lista en config).
- Las metas k de las cargas 4 y 5 se recalibran en el simulador: una corrida corta para que cada carga se pueda hacer cerca de cuando se abre.
- **Recompensas:** se conservan las de hoy (recompensa elevada a 1 + 0,375·(n−1), Brasas una sola vez 2/3/7/14, M_B ×1,002). Se suman: cada carga 4 mejora una pieza de la Óptica, y cada carga 5 da una mejora única del ciclo térmico (más Temple por salto, equilibrio más alto, Refrigerante gratis…).
- **Partidas beta:** las cargas ya completas quedan hechas aunque la regla cambie (`fuego.cargas` no se toca).
- Visual de las cargas combinadas y fundidas sobre la pila (los 5 rombos de la ficha siguen).
