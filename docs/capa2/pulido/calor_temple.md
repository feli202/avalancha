# Pulido · Calor de la pila, dos temperaturas y Temple

Reemplaza en parte la Temperatura de [../temperatura_motor.md](../temperatura_motor.md). Números calibrados con `balance/sim_capa2.py` (2026-11-29); viven en `config_capa2.json → pulido`.

## 1. El calor de la pila

- Cada avalancha da calor según su tamaño (cantidad de derrumbes): **Calor/s = k · (log10 del tamaño medio de avalancha)² · M_calor**, con k = 0,5 (en el simulador, tamaño medio = derrumbes por grano × (1 + c de la Cascada)). Con k más chico la T máxima arranca en 300 K y la primera vuelta dura 2 h. Las avalanchas gigantes dan además un golpe de calor al instante.
- Cascada, Mutaciones y todo lo que agranda las avalanchas de la Capa 0 pasa a importar también en el fuego (y Desborde / Metamorfosis con eso).
- **Visual:** las celdas que se derrumban seguido se ponen incandescentes (rojo → naranja → blanco según la Temperatura actual), en la misma pasada de render de la pila. Una avalancha grande deja una estela de brasas que se apaga despacio. Con "Reducir destellos", sin estela. Medir fps antes y después.

## 2. Dos temperaturas

- **Temperatura de equilibrio (T_eq):** es la fórmula de Temperatura que existe hoy (`temperatura(s)`: 300 + 700 · B_tot^0,12 · … + Compresión térmica + Calor latente; sin Esquirla de fuego, que se va; con 815 · B^0,165 las Brasas infladas por Temple y V la disparaban). Pasa a ser el **techo**: hasta dónde llega tu calor contra lo que se pierde. Sube con Brasas totales, nodos, Óptica y Temple.
- **Temperatura actual (T_act):** sube y baja entre 300 K y T_eq. El calor de la pila decide qué tan rápido se acerca a T_eq al calentar. Mientras más alta, más produce el Horno (Vidrio/s × 10^(3 · (T_act − 300) / 1000)) y más rinde todo: producción × 10^(0,5 · (T_act − 300) / 1000). El reparto del calor del Motor reparte (T_act − 300).
- **Temperatura máxima (T_máx):** el pico más alto alcanzado, permanente. Es la que suma a la Densidad (D_total = D + (T_máx − 300) / 1000, ×1,5 con Densidad ígnea), la del hito de Cristales/s (3.000 K) y la de la **Ignición (5.778 K)**. Las etapas del Motor siguen abriéndose por sistemas, no por T_máx.
- **Migración:** la Temperatura vieja de cada partida pasa a ser T_máx (nadie pierde nada); T_act arranca en 300 K.
- **La T máxima se gana mejorando, no esperando.**

## 3. El Temple (fuego contra hielo)

- Dos modos, con un botón grande en el Motor y uno chico al lado de la pila: **Calentar** (el calor se acumula) y **Enfriar** (el calor se descarga en la Escarcha eterna, que crece mucho más rápido mientras lo recibe). Sin Escarcha eterna no hay Enfriar ni Temple.
- **Un ciclo** = subir por encima del 70 % de T_eq y bajar por debajo del 30 %. Al cerrarlo: **Temple += 0,45 · (salto / 1000)² · M_temple** (salto = pico − valle; M_temple sube con las cargas 5 y Eco del temple).
- **Qué da el Temple:** multiplica las Brasas, abre la Lupa (5) y los lados de hielo de las bifurcaciones (5, 40, 80, 150 y 250, según cómo crece el Temple) y refuerza las reliquias: el Recocido (ex Templado del Horno) y además **+3 · log10(1 + Temple)** al multiplicador de las reliquias engarzadas. Eso hace de Cauce y Cascada una tercera fuente fuerte al final; sin eso, colores y escarcha pasan el 40 % en las últimas 3 h.
- **Velocidad del ciclo, entrelazada:** calentar más rápido se compra con Vidrio (**Tiro**, en el Horno, que conserva su flujo de estratos y absorbe a Convección); enfriar más rápido con Esquirlas (**Refrigerante**, nuevo, en la pantalla de la Escarcha donde estaban Esquirla de fuego y Geoda). Deshielo de fuego da niveles de Refrigerante gratis ([hitos_autocompradores.md](hitos_autocompradores.md)). Enfriar baja hacia 300 K a 0,004/s × (1 + 0,3 por nivel de Refrigerante; el nivel L cuesta 10^round(1 + 1,5 L) Esquirlas); Tiro calienta × (1 + 0,15 por nivel) y suma la Convección (flujo × (1 + 0,25 · (T − 300) / 1000)). Enfriando, la Escarcha crece × (1 + (T − 300) / 1000).
- **Decisión:** caliente rinde más ahora; frío da Esquirlas y Temple. Ciclos cortos dan poco Temple cada uno; amplios dan mucho pero tardan.
- **Automático:** el **Termostato** (hito de Fundición) alterna solo con los umbrales que elijas.
- **Visual:** medidor del ciclo con pico y valle; la pila pasa de incandescente a escarchada al enfriar.
