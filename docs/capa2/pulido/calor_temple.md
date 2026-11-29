# Pulido · Calor de la pila, dos temperaturas y Temple

Reemplaza en parte la Temperatura de [../temperatura_motor.md](../temperatura_motor.md). Números = puntos de partida para el simulador.

## 1. El calor de la pila

- Cada avalancha da calor según su tamaño (cantidad de derrumbes): **Calor/s = k · (log10 del tamaño medio de avalancha)² · M_calor**. Las avalanchas gigantes dan además un golpe de calor al instante.
- Cascada, Mutaciones y todo lo que agranda las avalanchas de la Capa 0 pasa a importar también en el fuego (y Desborde / Metamorfosis con eso).
- **Visual:** las celdas que se derrumban seguido se ponen incandescentes (rojo → naranja → blanco según la Temperatura actual), en la misma pasada de render de la pila. Una avalancha grande deja una estela de brasas que se apaga despacio. Con "Reducir destellos", sin estela. Medir fps antes y después.

## 2. Dos temperaturas

- **Temperatura de equilibrio (T_eq):** es la fórmula de Temperatura que existe hoy (`temperatura(s)`: 300 + 815 · B_tot^0,165 · … + Compresión térmica + Calor latente; sin Esquirla de fuego, que se va). Pasa a ser el **techo**: hasta dónde llega tu calor contra lo que se pierde. Sube con Brasas totales, nodos, Óptica y Temple.
- **Temperatura actual (T_act):** sube y baja entre 300 K y T_eq. El calor de la pila decide qué tan rápido se acerca a T_eq al calentar. Mientras más alta, más produce el Horno y más rinde todo: producción × 10^(0,5 · (T_act − 300) / 1000). El reparto del calor del Motor reparte (T_act − 300).
- **Temperatura máxima (T_máx):** el pico más alto alcanzado, permanente. Es la que suma a la Densidad (D_total = D + (T_máx − 300) / 1000, ×1,5 con Densidad ígnea), la del hito de Cristales/s (3.000 K) y la de la **Ignición (5.778 K)**. Las etapas del Motor siguen abriéndose por sistemas, no por T_máx.
- **Migración:** la Temperatura vieja de cada partida pasa a ser T_máx (nadie pierde nada); T_act arranca en 300 K.
- **La T máxima se gana mejorando, no esperando.**

## 3. El Temple (fuego contra hielo)

- Dos modos, con un botón grande en el Motor y uno chico al lado de la pila: **Calentar** (el calor se acumula) y **Enfriar** (el calor se descarga en la Escarcha eterna, que crece mucho más rápido mientras lo recibe). Sin Escarcha eterna no hay Enfriar ni Temple.
- **Un ciclo** = subir por encima del 70 % de T_eq y bajar por debajo del 30 %. Al cerrarlo: **Temple += (salto / 1000)^1,5 · M_temple** (salto = pico − valle).
- **Qué da el Temple:** multiplica las Brasas, abre los lados de hielo de las bifurcaciones (5, 25, 100, 400 y 1.500) y refuerza el Recocido de reliquias (ex Templado del Horno).
- **Velocidad del ciclo, entrelazada:** calentar más rápido se compra con Vidrio (**Tiro**, en el Horno, que conserva su flujo de estratos y absorbe a Convección); enfriar más rápido con Esquirlas (**Refrigerante**, nuevo, en la pantalla de la Escarcha donde estaban Esquirla de fuego y Geoda). Deshielo de fuego da niveles de Refrigerante gratis ([hitos_autocompradores.md](hitos_autocompradores.md)).
- **Decisión:** caliente rinde más ahora; frío da Esquirlas y Temple. Ciclos cortos dan poco Temple cada uno; amplios dan mucho pero tardan.
- **Automático:** el **Termostato** (hito de Fundición) alterna solo con los umbrales que elijas.
- **Visual:** medidor del ciclo con pico y valle; la pila pasa de incandescente a escarchada al enfriar.
