# Pulido · Bifurcaciones fuego o hielo

Reemplaza en parte [../red_fuego.md](../red_fuego.md).

## Cómo se abren

- El nodo de fuego se sigue comprando como hoy: Brasas, con el nodo en nv4 en la vuelta, permanente (y desde `redConFuego` arranca cada vuelta en nv4). Comprado, tiene el **lado fuego**.
- El **lado hielo** se habilita cuando el Temple llega al umbral de esa bifurcación: 5, 40, 80, 150 y 250 (en el orden de la tabla; calibrados 2026-11-29).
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

Números (calibrados): Densidad helada +0,0003 × espesor (logX); Magma w × (1 + 0,1 · (T − 300)/1000); Glaciar flujo × (1 + 0,3 × fracción del tiempo enfriando en los últimos 5 min); Eco frío +p · 300 · log10(Esquirlas totales); Cristal templado +1 Temple por Infinito; Abismo helado ×2 Esquirlas por estrato lleno. Con estos números el bot del simulador usa los dos lados de las 5 (Compactación: fuego de ~3:50 a ~5:25 y hielo antes y después; Eco y Cristalografía pasan a fuego después de las ~9:45).

## Nodos que se fusionan o cambian

- **Capilaridad de fuego**: deja de ser Convección y pasa a ser **Corriente térmica** (el calor de la pila también acelera los estratos: flujo × (1 + 0,05 · log10(1 + calor/s))). El efecto de Convección (flujo × T) se suma a **Tiro** del Horno, que además acelera el Calentar.
- **Sedimento II de fuego**: Sedimento fundido + Eco del Horno = **Colada** (más arena al Horno, y el Eco multiplica el Vidrio).
- **Eco II de fuego**: deja de ser Eco del Horno y pasa a ser **Eco del temple** (30 s después de cada ciclo se repite un 10 % de su Temple).
- **Migración:** quien ya tenía esos nodos los conserva con el efecto nuevo; si alguno se queda sin equivalente, se devuelven sus Brasas. Nadie pierde Brasas.

## En el juego (fase 7, 2026-12-01, rama `julian/bifurcaciones`)

- **Núcleo** (`src/core/bifurcaciones.ts`): `fuego.hielo` guarda los nodos del lado de hielo. `hieloAbierto` (nodo con fuego y Temple ≥ su umbral), `ladoHielo`, `cambiarLado`, `costoCambio`, `ladosSolos` (hito). Del lado de hielo `fuerzaFuego` vale 0 (el Espejo, si apunta al nodo, sigue copiando su fuego, como `Fuego.dens` del simulador). Glaciar lee `fuego.fracEnf` (se suaviza en `temperar` con `frac_enf_s`); Eco frío lee `escarcha.total` (Esquirlas que dio la Escarcha eterna); Cristal templado suma Temple en cada Infinito (`infinito.ts`).
- **Cambiar de lado**: gratis en los primeros `cambio_gratis_s` = 60 s de la vuelta ("al fundir"); después `ceil(0,02 × Brasas totales)` Brasas (`pulido.bifurcaciones`). El bot del simulador solo cambia al fundir, así que no lo paga.
- **Hito 370** (`bifurcaciones_auto`; 370 en config, no 30): interruptor "Bifurcaciones" en Automatización → Fuego (grupo Temple, pide Enfriar). Prendido, en cada tick: hielo en las abiertas al enfriar, fuego al calentar, gratis.
- **Fusionados**: Corriente térmica lee `calorPila` sin el suavizado de 60 s del simulador (`F.Qm`); Colada = el ×1,5 de s_8 de Sedimento fundido + lo que era Eco del Horno; Eco del temple = cada ciclo × (1 + 0,1). *shortcut:* el eco llega junto con el ciclo, no 30 s después (así lo modela el simulador). Migración: los tres nodos siguen comprados con el efecto nuevo; ninguna Brasa se devuelve ni se pierde.
- **Interfaz**: en el panel del nodo (Red) el quinto cuadro se parte en llama / cristal; tocar un lado cambia si es gratis y, si cuesta, abre la ficha con el botón "Pasar a hielo · N Brasas". La ficha muestra los dos lados (el que no está, tenue) y "se abre con Temple N". En el mapa el nodo toma el nombre de hielo en celeste. En el Motor, pestaña **Bifurcaciones** en la columna derecha (tarjeta en el celular): las 5 con llama / cristal y el costo del cambio.
- **Tests**: `tests/bifurcaciones.test.ts` contra `capa2_bifurcaciones.json` (`ref_capa2.py`: Densidad helada, Glaciar / Magma, Eco frío, Abismo helado, Eco del temple) + cambio, hito, Cristal templado, fusionados y guardado. `capa2_escalado.json` regenerado (Colada y Corriente térmica, ya sin casos pendientes).
