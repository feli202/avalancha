# Pulido · Bifurcaciones fuego o hielo

Reemplaza en parte [../red_fuego.md](../red_fuego.md).

## Cómo se abren

- El nodo de fuego se sigue comprando como hoy: Brasas, con el nodo en nv4 en la vuelta, permanente (y desde `redConFuego` arranca cada vuelta en nv4). Comprado, tiene el **lado fuego**.
- El **lado hielo** se habilita cuando el Temple llega al umbral de esa bifurcación: 5, 25, 100, 400 y 1.500 (en el orden de la tabla).
- En el panel del nodo, el cuadradito de la llama se parte en dos (llama / cristal). Cambiar de lado al fundir es gratis; a mitad de vuelta cuesta Brasas.
- Automático (hito de Fundición): cambian solas según el modo (fuego al calentar, hielo al enfriar).
- Regla del simulador: en cada bifurcación, los dos lados tienen que ganar en algún momento de la capa.

| Nodo | Fuego (lo de hoy) | Hielo (nuevo) |
|---|---|---|
| Compactación | Densidad ígnea: la T máxima suma ×1,5 a la Densidad | Densidad helada: el espesor de la Escarcha suma a la Densidad |
| Presión | Magma: el peso de los estratos crece con la T actual | Glaciar: los estratos crecen más mientras enfriás |
| Eco | Resonancia: el Eco cuenta las Brasas totales | Eco frío: el Eco cuenta las Esquirlas totales |
| Cristalografía | Cristal fundido: Vidrio en cada Infinito | Cristal templado: un poco de Temple en cada Infinito |
| Abismo | Abismo ardiente: cada estrato lleno multiplica el Horno | Abismo helado: cada estrato lleno multiplica las Esquirlas |

Magma pasa a leer la T actual (hoy lee la Temperatura permanente). Glaciar es candidato natural para bajar el pico de la Presión (48,7 % en el núcleo).

## Nodos que se fusionan o cambian

- **Capilaridad de fuego**: deja de ser Convección y pasa a ser **Corriente térmica** (el calor de la pila también acelera los estratos). El efecto de Convección (flujo × T) se suma a **Tiro** del Horno, que además acelera el Calentar.
- **Sedimento II de fuego**: Sedimento fundido + Eco del Horno = **Colada** (más arena al Horno, y el Eco multiplica el Vidrio).
- **Eco II de fuego**: deja de ser Eco del Horno y pasa a ser **Eco del temple** (30 s después de cada ciclo se repite un 10 % de su Temple).
- **Migración:** quien ya tenía esos nodos los conserva con el efecto nuevo; si alguno se queda sin equivalente, se devuelven sus Brasas. Nadie pierde Brasas.
