> Reemplazado en parte por docs/capa3/pulido/bifurcaciones.md y docs/capa3/pulido/hitos_autocompradores.md.

## La Red de fuego

Cada nodo tiene un quinto nivel, el de fuego, que se compra con Brasas, es permanente y transforma el nodo: nombre nuevo, efecto nuevo y aspecto nuevo. Para comprarlo, el nodo tiene que estar en nivel 4 en la vuelta actual; una vez comprado, su efecto de fuego está activo desde el inicio de cada vuelta y el nodo queda en nivel 4 (Violeta) para siempre: arranca cada vuelta en nv4 y una partida cargada con un nodo de fuego en nivel bajo sube a nv4 (`redConFuego`, 2026-11-28).

Cómo se ve:

- En la Red: el nodo de fuego cambia por completo: la columna o el anillo se llena de lava que late despacio, el nombre cambia, y las conexiones con sus vecinos se vuelven brasas.

- En el panel del nodo (el que se abre al tocarlo, con los 4 cuadraditos de nivel): aparece un quinto cuadradito especial, con forma de llama, después de Ámbar, Coral, Jade y Violeta. Muestra el efecto de fuego ("Ahora / Con fuego") y el precio en Brasas.

Precios desde la auditoría del pulido (2026-12-01): los que el simulador del pulido usaba en `pulido.sobre` pasaron a `red_fuego`; subieron otra vez con las recompensas de los logros (2026-12-23), que parten varios a la mitad (`precioFuego(id, s)`; la tabla es el precio de lista). La columna Sim es la hora del simulador de antes del pulido (orden viejo, por precio); los tiempos de ahora están en [pulido/ritmo.md](pulido/ritmo.md).

| Nodo | Con fuego | Qué hace | Precio (Brasas) | Sim |
|---|---|---|---|---|
| Memoria | Memoria eterna | Cada vuelta arranca con Memoria al máximo y los autocompradores van el doble de rápido | 1 | 0:13 |
| Sedimentación | Lecho infinito | Compresiones sin tope de 17, con escalado propio ([liberaciones.md](liberaciones.md)) | 4 | 1:11 |
| Cascada+ | Desborde | Cascada sin máximo de niveles, con softcap fuerte | 236 | 1:45 |
| Estratos | El Horno | Enciende el estrato 9 (Vidrio, [horno.md](horno.md)) | 1 | 2:14 |
| Mutación+ | Metamorfosis | Mutaciones sin máximo de niveles, con softcap fuerte | 2.368 | 2:39 |
| Eco | Resonancia | El Eco también cuenta las Brasas totales: Eco += p × 300 × B_tot^0,2 | 10 | 2:58 |
| Compactación | Densidad ígnea | La Temperatura suma ×1,5 a la Densidad | 3 | 3:06 |
| Defectos | Fallas | Abre las cargas 2–5 de los Defectos 1–4; la carga 1 de los 8 queda hecha para siempre (los 5–8, apenas se abren) | 2.368 | 3:22 |
| Frío | Escarcha eterna | La Escarcha no se rompe y da Esquirlas por segundo | 4 | 3:52 |
| Inercia | Inercia eterna | El impulso de los estratos ×(1 + √(horas de la vuelta)) | 2.400 | 4:20 |
| Presión | Magma | El peso de los Estratos ×(1 + 0,2 × (T − 300)/1000) | 1.600 | 4:31 |
| Cristalografía | Cristal fundido | Cada Infinito suma 10 s de Vidrio | 2.400 | 4:55 |
| Ruptura | Fusión del Infinito | Los Cristales pasan de 1e308 (las Brasas empiezan a escalar) | 3.000 | 4:54 |
| Germen | Hielo y fuego | La Escarcha crece ×(1 + 0,5 × (T − 300)/1000) | 2.400 | 6:02 |
| Engarces | Relicario de fuego | Inventario doble; engarzadas ×1,5; una reliquia de cada tipo cada 5 s, fusión y engarce solos (una de cada tipo) | 8.520 | 6:30 |
| Capilaridad | Convección | Flujo de los 8 estratos ×(1 + 0,5 × (T − 300)/1000) | 2.400 | 7:05 |
| Sedimento II | Sedimento fundido | El exponente del Vidrio (0,01 × s_8) ×1,5 | 4.260 | 7:40 |
| Defectos II | Fallas profundas | Abre las cargas 2–5 de los Defectos 5–8 | 12.840 | 7:39 |
| Compactación II | Compresión térmica | Cada compresión suma 0,05 K | 7.440 | 8:28 |
| Eco II | Eco del Horno | Vidrio ×10^(0,001 × p × log10 C) | 2.400 | 8:53 |
| Deshielo | Deshielo automático | Autocompradores para las mejoras de la Escarcha | 7.440 | 9:18 |
| Cristalografía II | Facetas de fuego | M_B ×(1 + 0,05 × cargas completas) | 8.750 | 9:34 |
| Engarces II | Engaste de lava | Un espacio más de reliquia; las equipadas cuentan como un nivel más | 16.820 | 9:38 |
| Abismo | Abismo ardiente | Vidrio ×2 por estrato lleno | 5.470 | 9:43 |
| Ruptura II | Fusión | Las Brasas escalan mejor: el exponente 5,2 ×1,387 | 327.000 | 9:48 |

El orden cambió respecto del punto de partida para seguir la tabla de ritmo: el Horno va después de Lecho y Desborde (DESBORDE ~1:30, Horno 2:00–2:30), Fallas antes que la Escarcha eterna, y el Relicario de fuego después de la Fusión del Infinito (~6:30). Los precios quedaron más chicos (5.000 → 1.814 el último) porque antes de la Fusión cada Fundición da solo M_B = 1–2 Brasas. En el simulador, Memoria eterna no duplica la velocidad de los autocompradores (el bot ya compra cada segundo) y Deshielo automático no cambia nada (el bot compra las mejoras de la Escarcha igual).

### Cómo quedó (fase 3, beta)

- `fuego.nodos` en la partida; precios de `red_fuego` en config; `puedeComprarFuego`/`comprarFuego` en `src/core/fuego.ts` (nodo en nv4 en la vuelta, Brasas, permanente). Los 25 nombres en `src/strings`.
- Funcionan **Memoria eterna** (al fundir, Memoria nv4 y sus 11 compresiones; autocompradores ×`autocompradores_x` = 2 más seguido: el paso del tick se divide), **Lecho infinito** (`umbralLog10` y `densidad`, ver [liberaciones.md](liberaciones.md)) **Resonancia** (`ecoLog10`) y, desde la fase 5, **El Horno** y **Cristal fundido** ([horno.md](horno.md)). El resto dice "Próximamente" y no se compra (`FUEGO_HECHO`); una partida beta que ya tenga otro nodo de fuego lo conserva.
- Panel del nodo (`Red.svelte`): una llama después de Violeta (naranja tenue apagada, degradé encendida). Al tocarla, o sola con el nodo en nv4: "Con fuego: nombre: efecto", el precio en Brasas y Encender. La lava en la Red y el aspecto definitivo son de la fase 4.

### Cómo quedó el aspecto (fase 4, beta)

- En la Red, un nodo con fuego cambia en cualquier nivel de la vuelta: su pila teñida de lava bajo un degradé que late despacio y a saltos (`steps(14)` en 5 s: menos de 3 cambios por segundo, quieto con Reducir movimiento o ahorro), aro de brasa, nombre de fuego (en el celular, el corto de `fuego.cortos`) y una llamita después de sus 4 cuadros. Sus conexiones con los vecinos son vetas de brasa (sin ramitas de escarcha) con un halo naranja.
- Panel del nodo: la llama es un SVG (contorno de brasa apagada, llena y con brillo encendida). Con fuego el título pasa al nombre de fuego y la cara a lava. "Ahora:" el efecto del nivel, "Con fuego:" el nombre y lo que hace (los que todavía no funcionan, con la descripción de `fuego.descripciones`) y el precio en Brasas, también en los "Próximamente".

### Fase 6 (beta)

- Funcionan también **Desborde**, **Metamorfosis**, **Densidad ígnea**, **Inercia eterna** y **Magma** ([liberaciones.md](liberaciones.md)); el panel muestra su efecto con el número de config (`ARG_FUEGO` en `Red.svelte`).

### Fase 7 (beta)

- Funcionan también **Escarcha eterna**, **Hielo y fuego**, **Relicario de fuego**, **Deshielo automático** y **Engaste de lava** ([escarcha_reliquias.md](escarcha_reliquias.md)). `casilleros_x`, `reliquias_x`, `cada_s`, `espacios` y `niveles` en config (`engarces`, `engarces2`); el simulador lee los de Engaste.

### Fase 9 (beta)

- Funcionan los 25: también **Fusión del Infinito** y **Fusión** ([escalado_ignicion.md](escalado_ignicion.md)), **Convección** (`flujoFuego`), **Sedimento fundido**, **Abismo ardiente** y **Eco del Horno** (`vidrioLog10`) y **Compresión térmica** (`comprimir` suma 1 a `fuego.compresiones`; `temperatura` suma 0,05 K por cada una). `FUEGO_HECHO` y el "Próximamente" del panel se borraron; el panel muestra `fuego.efectos` con el número de config o, si no tiene, `fuego.descripciones` (Fallas, Fallas profundas). Antes, Fallas, Fallas profundas y Facetas de fuego estaban encendibles pero sin texto en `efectos`: el panel tiraba un error al ver su llama.
