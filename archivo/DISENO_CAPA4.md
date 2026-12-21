# Avalancha — Capa 4: Vacío (diseño)

21 dic 2026 · @Felipe

## Resumen

**La Capa 4 dura 15–20 h activas: después de la Ignición, la pila se vuelve una estrella en el vacío, y la química (la tabla periódica hasta el hierro) es el mapa que guía toda la capa.** Termina con la **Supernova**: el hierro no se puede fusionar y la estrella explota.

**Decisiones tomadas:**

| Tema | Decisión |
| --- | --- |
| Duración | 15–20 h activas; primera vuelta de varias horas, desde la quinta 20–30 min, al final 5–10 min |
| Entrada | Reinicio grande al entrar: se conservan solo logros y aspectos |
| Reinicio que se repite | **Colapso**, que da **Masa solar; cada Colapso pide más temperatura que el anterior** |
| Mapa de la capa | **Nucleosíntesis**: la tabla periódica, del hidrógeno al hierro (26 elementos) |
| Capas 1–3 | Siguen, con estética de vacío y más fuertes: la Red pasa a ser una Constelación con nivel estelar, la Escarcha una Nebulosa; la Gravedad las potencia y se ve en la pantalla del Colapso |
| π | **El Vacío**: se entra y se sale cuando se quiere (como la Dilatación de Antimatter Dimensions) y da **Radianes** |
| Geometrías | 5, en escalera: Cruz → Espiral → Hexagonal → Diagonal → Radial, una por cada dígito de π |
| Planetas | 3 (Cauce, Cascada, Mutaciones) + Cometa, sin inventario, suben solos, con resonancias de órbita |
| Mitad de capa | Espacio-tiempo: pozo gravitatorio, velocidad de la luz, tiempo guardado |
| Endgame | Criticalidad, Antiarena, Materia oscura y Expansión |
| Actividad | Cada mecánica arranca manual y se automatiza con elementos de la tabla |
| Estética | Negro profundo; la pila es la estrella y la única fuente de luz |
| Nombre en el juego | Capa 4 |

Todos los números del doc son **puntos de partida**: se calibran en el simulador antes de programar.

## Entrada y Colapso

**Cada vuelta de la Capa 4 recorre las tres capas anteriores y termina con un Colapso, que da Masa solar; cada Colapso pide más temperatura que el anterior, así la capa escala de forma controlada.** La primera vuelta dura unas 3 h; la química las va acortando hasta 5–10 min al final.

### La entrada (una sola vez)

- Después de la cinemática de la Ignición, la pila en plasma se encoge hasta ser una estrella en un fondo negro. Aparece la Capa 4 en la barra lateral.
- **Reinicio grande:** se reinicia todo lo de las Capas 1–3, incluido lo permanente de Fuego (Brasas, Temple, nodos de fuego, Vidrio, Óptica, hitos de Fundición, Automatización). Se conservan los logros (con sus recompensas), los aspectos y las estadísticas.

### La Gravedad: el empuje base, visible

- Para que rehacer las capas no sea un castigo, la estrella da **Gravedad**: un empuje a todo lo de las Capas 1–3. Arranca en producción ^1,05 y crece con la Masa solar total (punto de partida: ^(1 + 0,05 · log10(1 + Masa solar total))).
- **Se ve en la pantalla del Colapso:** la estrella en el centro curva el espacio como una tela que se hunde, y desde el pozo salen líneas de luz hacia cada sistema que potencia, cada una con su número: Arena ^1,05, Cristales ×, Brasas ×, Temperatura actual ×, Vidrio ×. Cuando la Gravedad sube, el pozo se hunde más y las líneas brillan más.
- Al tocar una línea, un desglose de cuánto aporta la Gravedad a ese sistema.

### El Colapso

- **Requisito que sube:** el Colapso número n pide llegar a una temperatura cada vez más alta en la vuelta (punto de partida):

```latex
T_{\text{req}}(n) = 5778 \cdot 1{,}4^{\,n-1}\ \text{K}
```

- Así el primero es la Ignición (5.778 K) y hacia el Colapso 30 se pide del orden de 10^8 K, las temperaturas reales de los núcleos estelares que queman helio y carbono. La capa crece, pero cada paso hay que ganarlo.
- **Masa solar al colapsar** (punto de partida): una estrella más caliente es más masiva, igual que en la realidad. Pasar el requisito con margen da más.

```latex
\text{Masa solar} = \left\lfloor M_{MS} \cdot \left(\frac{T_{\max}}{T_{\text{req}}(n)}\right)^{3} \right\rfloor
```

- **Qué reinicia el Colapso:** todo lo de las Capas 1–3 de esa vuelta. **Qué es permanente:** Masa solar, Gravedad, elementos de la tabla, Radianes, dígitos de π, geometrías, planetas y todo lo de endgame.
- **Colapso automático:** muy tarde, con el Cromo (elemento 24).
- **Visual:** la estrella se encoge hacia adentro, un destello blanco y vuelve a nacer un grano en el centro.

## Nucleosíntesis: la tabla periódica

**La tabla periódica es el mapa de la capa: 26 elementos, del hidrógeno al hierro, y cada uno trae una mecánica propia.** No es un árbol de habilidades más: los elementos se fabrican en la estrella. Se ve como la tabla real (filas 1 a 4 hasta el hierro), se puede girar y hacer zoom, y los que todavía no tenés aparecen apagados.

### Cómo se consigue un elemento

1. **El Núcleo fusiona.** El Horno de Fuego se vuelve el núcleo de la estrella y fusiona el último elemento que tenés en el siguiente. La velocidad depende de la **Temperatura actual** (el ciclo de calentar y enfriar sigue importando) y de la Masa solar.
2. **Cada elemento pide una temperatura mínima en el núcleo**, cada vez más alta, como en las estrellas reales.
3. **La primera fila (hidrógeno y helio) es gratis:** se consigue solo fusionando, con poco calor, **durante la primera vuelta**, antes del primer Colapso, y la acelera.
4. Desde el litio, cuando juntás suficiente cantidad del elemento nuevo, lo **comprás con Masa solar** y queda en la tabla para siempre.

### Las familias tienen una regla (y enseñan química real)

- **Gases nobles (He, Ne, Ar):** no reaccionan, “se cuidan solos”: **automatizan**.
- **Metales alcalinos (Li, Na, K):** muy reactivos, “explotan”: cada uno **abre un sistema grande**.
- **Alcalinotérreos (Be, Mg, Ca):** forman **planetas**.
- **Halógenos (F, Cl):** **espacio-tiempo**.
- **Metales de transición (Sc a Mn):** el **endgame**, más el Colapso automático, muy tarde.

| # | Elemento | Familia | Qué da |
| --- | --- | --- | --- |
| 1 | Hidrógeno | No metal | Enciende el Núcleo: empieza la fusión (gratis, en la primera vuelta) |
| 2 | Helio | Gas noble | Automatiza la Capa 1 entera (gratis, en la primera vuelta) |
| 3 | Litio | Alcalino | Abre los **Planetas**: el primero, Cauce |
| 4 | Berilio | Alcalinotérreo | Segundo planeta: Cascada |
| 5 | Boro | Metaloide | Abre la **Nebulosa** |
| 6 | Carbono | No metal | Abre el **nivel estelar** de la Constelación |
| 7 | Nitrógeno | No metal | La Constelación conserva sus niveles 1–4 entre Colapsos; Estratos y Horno arrancan llenos |
| 8 | Oxígeno | No metal | Termostato desde el inicio y más Temple por ciclo |
| 9 | Flúor | Halógeno | Abre el **Pozo gravitatorio** |
| 10 | Neón | Gas noble | Automatiza las Capas 2 y 3 (Infinito, Fundición, liberaciones, Defectos ya hechos) |
| 11 | Sodio | Alcalino | Abre **el Vacío (π)**: llega cerca de la vuelta 5 |
| 12 | Magnesio | Alcalinotérreo | Tercer planeta: Mutaciones. Abre las resonancias |
| 13 | Aluminio | Metal | El Vidrio y la Óptica pasan a ser permanentes |
| 14 | Silicio | Metaloide | Abre el **Telescopio**: piezas de Óptica nuevas, pagadas con Vidrio, que mejoran la Nebulosa y más adelante los detectores |
| 15 | Fósforo | No metal | Abre la **Velocidad de la luz** |
| 16 | Azufre | No metal | Más Radianes y una pila del Vacío más fuerte |
| 17 | Cloro | Halógeno | Abre el **Tiempo guardado** |
| 18 | Argón | Gas noble | Automatiza el Vacío y las órbitas de los planetas |
| 19 | Potasio | Alcalino | Abre la **Criticalidad** |
| 20 | Calcio | Alcalinotérreo | Cuarto planeta: el **Cometa** |
| 21 | Escandio | Transición | Abre la **Antiarena** |
| 22 | Titanio | Transición | Resonancias más fuertes; las geometrías ganadas se conservan siempre |
| 23 | Vanadio | Transición | Abre la **Materia oscura** |
| 24 | Cromo | Transición | **Colapso automático** (“apenas llegás” o “multiplicar mi Masa solar ×N”) |
| 25 | Manganeso | Transición | Abre la **Expansión del universo** |
| 26 | Hierro | Transición | No se puede fusionar: **Supernova** y fin de la capa |

Cada elemento muestra al tocarlo un dato real corto (“el oxígeno que respirás se hizo en una estrella”): la capa enseña química sin decirlo.

## El Vacío y π

**El Vacío es una pantalla aparte donde casi todo se apaga y queda una pila diminuta; ahí se mide π con la pila, y cada dígito correcto da una geometría nueva.** Se abre con el Sodio, cerca de la vuelta 5.

### Cómo se juega

- **Entrás y salís cuando querés**, como la Dilatación de Antimatter Dimensions. Al entrar, la vuelta actual queda en pausa.
- **Adentro:** fondo negro absoluto, sin menús de las otras capas. Solo una pila chica (radio limitado) con producción muy nerfeada (exponente × 0,5) y tres mejoras propias que se compran con la energía de adentro.
- **La medición:** el juego mide el área y el radio de la pila estable y calcula su estimación de π (área / radio²). Se ve en grande, dígito por dígito, con los correctos encendidos.
- **Al salir ganás Radianes** según la mejor energía que lograste adentro. Los Radianes compran mejoras del Vacío (la pila de adentro más fuerte y más redonda) y un bonus chico afuera.
- **El círculo virtuoso:** una pila en cruz nunca es redonda, así que su π da pocos dígitos. Cada geometría la redondea más y da más dígitos. Los dígitos dan geometrías y las geometrías dan dígitos.

### Las geometrías (lineales, cada una mejor que la anterior)

| Dígito logrado | Geometría | Regla | Cómo se ve |
| --- | --- | --- | --- |
| (inicio) | Cruz | Derrumba con 4 | Simetría de 4 |
| 3,1 | Espiral | Derrumba con 5: 4 rectos + 1 en diagonal que rota | La pila gira |
| 3,14 | Hexagonal | Derrumba con 6 | Copo de nieve |
| 3,141 | Diagonal | Derrumba con 8 | Simetría de 8 |
| 3,1415 | Radial | Grilla en anillos | Casi un círculo |
| 3,14159 y más | — | Cada dígito más da un multiplicador permanente | — |

- Cada geometría cambia la pila **en todas las capas**, no solo en el Vacío: la estética de toda la partida evoluciona.
- **El umbral es igual a la cantidad de granos que reparte** (si repartiera más de lo que saca, la pila nunca para). Lo que hace mejor a cada escalón es que mueve más granos por derrumbe y arma avalanchas más grandes.
- **El multiplicador de cada geometría se mide de verdad:** Claude Code simula cada grilla, cuenta los derrumbes por grano y ese número es el bonus. Sale de la matemática real, no de un número inventado.
- La estimación de π que se muestra sale de un modelo de la forma de la pila (barato de calcular); la pila que se ve es la simulación real.

### Que no se pueda romper (adentro no se reinicia nada)

- **Los Radianes pagan solo récords:** se guarda la mejor energía histórica lograda adentro, y al salir ganás solo la diferencia entre los Radianes de tu nuevo récord y los que ya cobraste. Entrar y salir mil veces sin mejorar da 0. Es el mismo criterio que los Taquiones de la Dilatación.
- **Lo de adentro se queda adentro:** las tres mejoras compradas con la energía del Vacío se reinician al salir; nada de lo que pasa adentro produce Cristales, Brasas ni Masa solar afuera.
- **La vuelta de afuera queda congelada** mientras estás adentro (no produce, no cuenta tiempo de vuelta), así no se puede producir en los dos lados a la vez.
- **Sin progreso offline adentro:** si cerrás el juego dentro del Vacío, al volver estás afuera.
- **El pico del tiempo guardado tiene techo:** cuánto se puede almacenar lo marcan las mejoras de espacio-tiempo, y lo que gana en Radianes pasa por la misma regla de récords.
- **El simulador lo prueba:** un bot “tramposo” que entra y sale en bucle, otro que solo junta tiempo y lo suelta, y otro que nunca entra. Ninguno puede superar al bot normal por más del 10 %.

## Espacio-tiempo, Planetas, Nebulosa y Constelación

### Espacio-tiempo (mitad de la capa)

Tres piezas, cada una abierta por un elemento. Funcionan como el agujero negro de Antimatter Dimensions: **al principio actúan de a ratos, y con las mejoras cada vez duran más, juntan más y recargan más rápido, hasta que maxeadas están activas todo el tiempo.**

- **Pozo gravitatorio (Flúor):** el centro de la pila se hunde y ahí el tiempo corre más lento. Funciona en **pulsos**: se activa, dura un rato y se recarga (punto de partida: activo 10 s cada 5 min). Mientras está activo, el centro produce mucho más y se junta tiempo guardado.
  - Mejoras: más duración del pulso, menos recarga, más fuerza. Con todas al máximo, la duración alcanza a la recarga y **el Pozo queda activo siempre**.
  - Se ve: el centro se curva como una tela que se hunde; una barra circular alrededor marca el pulso y la recarga.
- **Velocidad de la luz (Fósforo):** las avalanchas viajan por la grilla a una velocidad *c*, y una avalancha enorme se ve propagarse. Mejorar *c* da más derrumbes por segundo.
- **Tiempo guardado (Cloro):** el tiempo que junta el Pozo se acumula hasta un techo. Adentro del Vacío se suelta: la pila diminuta corre ×N de velocidad mientras dure.
  - Mejoras: techo más alto, más tiempo juntado por pulso y una suelta más larga.
  - **Balance dentro de π:** el tiempo guardado acelera la pila del Vacío, pero los Radianes siguen pagando solo récords, y el techo crece más lento que la dificultad de los dígitos. El simulador verifica que soltar el tiempo nunca dé más de un dígito de golpe.
  - **Decisión:** soltarlo ahora o esperar al techo para un pico más grande (o a la próxima avalancha gigante).
- **Automático:** el Argón automatiza el Vacío; una mejora tardía suelta el tiempo sola en el mejor momento.

### Planetas (antes, las reliquias)

- **Sin inventario.** Un planeta por tipo: Cauce (Litio), Cascada (Berilio), Mutaciones (Magnesio) y el **Cometa** (Calcio). Dan el mismo tipo de efecto que las reliquias.
- **Suben de nivel solos** cada segundo, según la velocidad de su órbita.
- **Las órbitas siguen la ley real de Kepler:** cuanto más lejos, más lenta. Se elige el radio de cada órbita (con Masa solar): cerca sube rápido de nivel; lejos da más espacio a la Nebulosa.
- **Resonancias (Magnesio):** cuando dos períodos quedan en proporción 2:1 o 3:2, los dos planetas se potencian. Acomodar las órbitas para encadenar resonancias es un rompecabezas propio.
- **El Cometa:** órbita muy alargada. Cada vez que pasa cerca de la estrella da un golpe grande durante un rato, y conviene preparar la vuelta para ese momento.

### Nebulosa (antes, la Escarcha) y el Vidrio

- Se abre con el Boro. Es una nube de polvo alrededor de la estrella que crece con el tiempo y da **Polvo**.
- **El Polvo forma planetas:** acelera la subida de nivel de los planetas, como pasa en la realidad.
- Sigue la lógica de fuego y hielo: al enfriar, la Nebulosa recibe el calor descargado y crece más rápido.
- **El Vidrio sigue siendo clave:** las mejoras de la Escarcha evolucionan en mejoras de la Nebulosa (Condensación, Brillo estelar, Acreción) y se pagan con **Vidrio**: el Horno-Núcleo lo sigue produciendo. Con el Aluminio el Vidrio pasa a ser permanente, y con el Silicio se abre el **Telescopio**, piezas de Óptica nuevas (también con Vidrio) que ven más lejos en la Nebulosa y después sirven de detectores para la Materia oscura.

### Constelación (antes, la Red)

- Los nodos pasan a ser estrellas unidas por líneas finas, sobre fondo negro. **Todos sus niveles normales salen potenciados** por la Gravedad.
- **Nivel estelar (Carbono):** después del nivel de fuego, cada nodo gana un nivel más, el estelar, que no solo lo hace más fuerte: **cambia cómo se juega**. En el panel aparece un sexto cuadradito con forma de estrella. Ejemplos (la lista de los 25 se define con el simulador):

| Nodo | Nivel estelar | Qué cambia |
| --- | --- | --- |
| Ruptura | Horizonte de sucesos | Los Infinitos se vuelven continuos: los Cristales entran por segundo, sin hacer Infinito |
| Estratos | Capas estelares | Los 8 estratos pasan a ser las capas de la estrella y alimentan directo al Núcleo |
| Cascada+ | Lluvia de meteoros | Las avalanchas empiezan en varios puntos a la vez |
| Mutación+ | Evolución estelar | Las Mutaciones cambian el tipo de estrella (enana, gigante, supergigante), cada una con su efecto |
| Engarces | Sistema planetario | Un quinto planeta a elección |
| Defectos | Anomalías | Los Defectos se pueden jugar dentro del Vacío, con recompensas en Radianes |
| Memoria | Memoria cósmica | Los Colapsos conservan un porcentaje de lo de la vuelta anterior |

- Con el Nitrógeno, la Constelación conserva sus niveles 1–4 entre Colapsos.

## Endgame: cuatro mecánicas nuevas

**Las cuatro llegan en el último tercio de la capa, cada una con un metal de transición (o el Potasio), y cada una toca al menos dos sistemas que ya existen.** Las elegimos porque no las vimos en otros incrementales.

### Criticalidad (Potasio)

- Es la ciencia real de la pila de arena: las avalanchas siguen una **ley de potencia**, muchas chicas y alguna gigante rarísima.
- Un **Sismógrafo** registra cada avalancha en un gráfico en vivo. Las mejoras suben la probabilidad de las gigantes.
- **Las gigantes dan recompensas desproporcionadas:** Masa solar extra en la vuelta y, si pasan dentro del Vacío, cuentan doble para los Radianes.
- Con el Cromo, el Sismógrafo avisa unos segundos antes de cada gigante, para soltar el tiempo guardado justo ahí.

### Antiarena (Escandio)

**En una frase: es la pila al revés.** Un grano suma y empuja hacia afuera; un antigrano resta y tira hacia adentro.

- **El antigrano:** cuando cae sobre una celda, le saca un grano. Si una celda queda “en negativo”, se derrumba al revés: les pide un grano a sus 4 vecinas. Eso es una **implosión**, una avalancha que se mueve hacia adentro y se ve como una onda oscura que se cierra.
- **Para qué sirve, primero:** el centro de la pila está lleno por el Pozo gravitatorio. Una implosión lo vacía, el Pozo se recarga antes y la pila queda lista para una avalancha gigante. Decisión: guardar el centro lleno (más tiempo) o vaciarlo (más avalanchas).
- **Para qué sirve, después: Rebobinar.** Al colapsar, la estrella guarda un “eco” de la vuelta. Al empezar la siguiente, podés gastar antigranos para rebobinar ese eco y arrancar con un porcentaje del progreso de la vuelta anterior (punto de partida: 5 %, con mejoras hasta 40 %).
- **De dónde salen los antigranos:** de las implosiones mismas (cada una devuelve un poco) y de las avalanchas gigantes de la Criticalidad.
- **Visual:** los antigranos son puntos negros con borde brillante; las implosiones son ondas oscuras sobre la estrella.

### Materia oscura (Vanadio)

- Un recurso que **nunca se muestra como número**. Solo se deduce por sus efectos: los planetas giran más rápido de lo que deberían.
- Se invierte “a ciegas” en detectores, y los detectores dan pistas: velocidades de órbita, curvas de rotación. Leer las pistas bien es la habilidad.
- Afecta la gravedad: fortalece el Pozo y las resonancias.

### Expansión del universo (Manganeso)

- La grilla **se expande** con el tiempo y aparecen celdas nuevas en el borde.
- Lo lejano rinde menos (**corrimiento al rojo**: el borde de la pila se ve rojizo), pero hay mucho más espacio para avalanchas.
- Se mejora con la **constante de Hubble**. La geometría Radial aprovecha mejor la expansión, y las órbitas de los planetas se agrandan solas.

Cada una arranca manual y tiene su automatización más adelante, ganada con mejoras propias.

## Logros que son progresión (todas las capas)

**Los logros dejan de ser solo trofeos: cada uno da una recompensa concreta, y algunos son necesarios para avanzar, como en Revolution Idle.** Esto se aplica a las cuatro capas, así que también se reworkean los logros de Arena, Cristalización y Fuego.

### Tipos de recompensa

| Tipo | Ejemplo |
| --- | --- |
| Divisor de costos | “Diez Infinitos”: los nodos del anillo 2 de la Red cuestan ÷3 |
| Multiplicador | “Mandala perfecto”: la producción de la Arena ×2 |
| Automatización | “Cinco Fundiciones rápidas”: el autocomprador de los estratos compra de a 10 |
| Calidad de vida | “Primer Colapso”: se puede comprar el máximo de cada fila de un toque |
| Desbloqueo | “Primer dígito de π”: una mejora nueva del Vacío |

### Reglas

- **Algunos logros son llave:** el juego está balanceado contando con ellos. Por ejemplo, los logros de Cristalización dividen el costo de nodos clave de la Red, y sin ellos esos nodos llegan mucho más tarde. Esto le da a cada capa objetivos chicos y frecuentes además de los grandes.
- **Cada logro muestra su recompensa antes de conseguirlo** (“Da: nodos del anillo 2 ÷3”) y un brillo cuando se cumple.
- **Los logros secretos dan recompensas de calidad de vida o estéticas,** nunca llaves: nadie se traba por no encontrar un secreto.
- **Las partidas existentes reciben todo lo que ya ganaron** al actualizar.
- **Balance:** cambia el ritmo de las Capas 1–3, así que cada simulador incorpora los logros y se recalibra antes de programarlo.
- **Pantalla de logros:** con las pestañas por capa que ya existen, y un filtro “con recompensa pendiente” para ver qué conviene perseguir.
- **Una recompensa por cada logro de la Capa 4:** por ejemplo, cada familia completa de la tabla (todos los gases nobles, todos los alcalinos) da un logro con una recompensa grande.

## Cómo se entrelaza todo

**Cada recurso de la Capa 4 tiene al menos dos fuentes y dos gastos, y casi siempre uno de ellos está en otro sistema.** Ningún sistema se puede ignorar sin que otro se frene.

| Recurso | Sale de | Se usa en |
| --- | --- | --- |
| Masa solar | Colapso (según cuánto pasás el requisito); avalanchas gigantes | Comprar elementos; radio de las órbitas; Gravedad |
| Gravedad | Masa solar total | Potencia todo lo de las Capas 1–3 (se ve en la pantalla del Colapso) |
| Elementos (cantidad en el Núcleo) | Fusión del Núcleo, que depende de la Temperatura actual de Fuego | Desbloquear el siguiente elemento de la tabla |
| Vidrio | El Horno-Núcleo | Mejoras de la Nebulosa; Telescopio |
| Radianes | Salir del Vacío con récord nuevo; gigantes dentro del Vacío | Mejoras del Vacío; bonus afuera |
| Dígitos de π | La redondez de la pila del Vacío | Geometrías (que cambian la pila en todas las capas) |
| Tiempo guardado | Los pulsos del Pozo gravitatorio | Soltarlo en el Vacío para picos de energía |
| Polvo | La Nebulosa (crece más al enfriar) | Subida de nivel de los planetas |
| Niveles de planetas | Su órbita (segundos) + Polvo + resonancias | Efectos tipo reliquia sobre Cauce, Cascada y Mutaciones |
| Antigranos | Implosiones; avalanchas gigantes | Implosiones (alivian el Pozo); Rebobinar |
| Materia oscura (invisible) | Detectores del Telescopio | Gravedad: Pozo y resonancias más fuertes |
| Recompensas de logros | Cumplir logros de cualquier capa | Divisores de costo, multiplicadores, automatizaciones, calidad de vida |

**Los lazos más importantes:**

- **Fuego alimenta a la química:** sin un buen ciclo de calentar y enfriar, el Núcleo no llega a la temperatura del elemento siguiente.
- **El Vacío alimenta a todas las capas:** las geometrías que ganás con π cambian la pila en todos lados.
- **El espacio-tiempo une la vuelta normal con el Vacío:** el tiempo se guarda afuera y se gasta adentro.
- **La Nebulosa alimenta a los planetas,** y los planetas potencian a las Capas 1 y 2.
- **La Criticalidad conecta todo:** las gigantes dan Masa solar afuera y Radianes adentro.

## Supernova, estética y puente a la Capa 5

### La Supernova (fin de la capa)

- Llega con el **Hierro**: fusionarlo cuesta energía en vez de darla, el núcleo ya no se sostiene y la estrella colapsa por última vez.
- **Cinemática:** el núcleo se apaga, la estrella se hunde, silencio de un segundo y una explosión blanca que barre la pantalla. Quedan elementos brillantes que salen despedidos y, en el centro, un punto negro que se traga la luz: un **agujero negro**. Corte a negro: “Capa 5 próximamente”. Con “Reducir destellos”, la explosión es un fundido.
- **Pantalla de resumen** como las de las otras capas: tiempo, Colapsos, elementos, dígitos de π, mayor avalancha, foto de la estrella; descargable, con links a Discord e itch.io.

### Estética del vacío

- **Negro profundo.** La única fuente de luz es la pila, que brilla como una estrella: blanco en el centro, azul y celeste hacia afuera.
- **Lo demás se ilumina por la estrella:** paneles casi invisibles, bordes finos que reflejan su luz, números en blanco frío.
- **Las capas viejas cambian de piel:** la Arena con granos de luz, la Constelación de estrellas, la Nebulosa de polvo azul, el Horno como núcleo.
- **Mucho espacio vacío a propósito:** la capa tiene que sentirse inmensa y silenciosa. Sonido grave y lejano.
- Respetar “Reducir destellos” y el límite de 3 destellos por segundo.

### Puente a la Capa 5

- En la realidad, los elementos más pesados que el hierro solo nacen en supernovas y en choques de estrellas de neutrones. **La Capa 5 continúa la tabla periódica más allá del hierro.**
- El agujero negro del final apunta a la singularidad y al tiempo como tema de la Capa 5.
- En la Capa 4 solo se insinúa: silueta en la barra lateral, nada de mecánicas nuevas.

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
